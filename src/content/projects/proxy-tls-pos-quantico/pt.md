## Por que esse projeto

Quase toda conexão segura hoje depende de RSA, curvas elípticas ou Diffie-Hellman. Os três se apoiam em fatoração ou logaritmo discreto, e um computador quântico grande o bastante, rodando o algoritmo de Shor, resolveria esses problemas em tempo viável. A criptografia simétrica, como o AES, sofre bem menos: o algoritmo de Grover só diminui a margem de segurança.

A computação quântica é uma tecnologia em ascensão, e a migração para algoritmos resistentes a ela já é uma realidade. Esses algoritmos, chamados de pós-quânticos, rodam em computadores comuns, mas se baseiam em problemas que continuam difíceis mesmo para uma máquina quântica. O NIST publicou os primeiros padrões em 2024. Eu queria descobrir, na prática, quanto custa colocar esses algoritmos num túnel TLS em que as duas pontas provam quem são.

## Base teórica em resumo

<div class="tblwrap"><table>
<thead><tr><th>Peça</th><th>O que faz</th><th>Onde entra</th></tr></thead>
<tbody>
<tr><td><strong>ML-KEM-1024</strong><br><span class="src">FIPS 203</span></td><td>Combina um segredo entre as duas pontas usando reticulados</td><td>Troca de chaves do TLS</td></tr>
<tr><td><strong>ML-DSA-65</strong><br><span class="src">FIPS 204</span></td><td>Gera e confere assinaturas digitais, também com reticulados</td><td>Certificados X.509 e assinatura do handshake</td></tr>
<tr><td><strong>TLS 1.3 com mTLS</strong><br><span class="src">RFC 8446</span></td><td>Cifra a conexão; no mTLS, cliente e servidor apresentam certificado</td><td>O túnel entre os proxies</td></tr>
<tr><td><strong>Ghostunnel</strong></td><td>Proxy TLS em Go que protege aplicações sem mexer no código delas</td><td>As duas pontas do túnel</td></tr>
<tr><td><strong>crypto/tls do Go</strong></td><td>Biblioteca que implementa o TLS usado pelo Ghostunnel</td><td>Onde o ML-KEM foi habilitado</td></tr>
</tbody></table></div>

Um detalhe que guiou o projeto: o ML-KEM sozinho não prova quem está do outro lado da conexão. Essa parte é do ML-DSA, junto com a validação dos certificados. Por isso os dois precisam estar presentes para a autenticação ser pós-quântica de verdade.

## Arquitetura

<figure class="arch" aria-label="Arquitetura do túnel entre as duas máquinas virtuais">
  <div class="arch-grid">
    <div class="vm vm1" aria-hidden="true"></div>
    <div class="vm vm2" aria-hidden="true"></div>
    <span class="vm-l l1">VM cliente</span>
    <div class="node a1"><b>Aplicação</b><span>Netcat cliente</span></div>
    <div class="vlink t1">TCP local</div>
    <div class="node proxy p1"><b>Ghostunnel</b><span>modo cliente</span></div>
    <div class="tunnel"><span>TLS 1.3 + mTLS</span><i aria-hidden="true"></i><small>ML-KEM-1024 · ML-DSA-65</small></div>
    <span class="vm-l l2">VM servidor</span>
    <div class="node proxy p2"><b>Ghostunnel</b><span>modo servidor</span></div>
    <div class="vlink t2">TCP local</div>
    <div class="node a2"><b>Backend</b><span>Netcat servidor</span></div>
  </div>
  <div class="arch-ca"><b>CA de teste em ML-DSA-65</b><span>assina os certificados das duas pontas e não participa do tráfego</span></div>
</figure>

## Implementação

### 1. Certificados em ML-DSA-65

Com o OpenSSL 3.6.0, conferi que o ML-DSA estava disponível no provider padrão e gerei as chaves da CA, do cliente e do servidor. A CA ganhou um certificado autoassinado e, a partir dos pedidos das duas pontas, assinou os certificados de cada uma.

### 2. Primeiro obstáculo: o formato da chave

Na primeira execução, o Ghostunnel recusou as chaves privadas. O OpenSSL salvava cada chave com a semente e a versão expandida juntas, e o carregador só aceitava a semente. Pela documentação do OpenSSL, converti as chaves para o formato só com semente e juntei cada uma ao seu certificado num arquivo `.pem`:

```bash
openssl pkey -in chave.pem -out chave-seed.pem \
  -provparam ml-dsa.output_formats=seed-only
```

### 3. Segundo obstáculo: forçar o ML-KEM-1024

O Ghostunnel monta a configuração do TLS na função `buildConfig`, em `tls.go`, e ela não fixava o grupo de troca de chaves. Usando o suporte que chegou no Go 1.27, restringi a conexão ao TLS 1.3 e ao ML-KEM-1024:

```go
MinVersion:       tls.VersionTLS13,
MaxVersion:       tls.VersionTLS13,
CurvePreferences: []tls.CurveID{tls.MLKEM1024},
```

Recompilei com o Go 1.27.1, copiei o executável para a segunda máquina e conferi que o hash SHA-256 era igual nas duas.

### 4. Provar que o túnel usa o que deveria

Uma conexão funcionando não diz quais algoritmos ela usou. Então fui olhar os pacotes com o TShark e o Wireshark:

- No **ClientHello**, o cliente oferece TLS 1.3 e o grupo 514, que é o ML-KEM-1024.
- No **ServerHello**, o servidor responde com o mesmo grupo. Isso confirma a escolha, não só a oferta.
- As mensagens de autenticação viajam cifradas. Para abri-las, compilei uma versão de diagnóstico do servidor com `KeyLogWriter`. As duas **CertificateVerify**, do cliente e do servidor, trazem o esquema 0x0905 (ML-DSA-65). A assinatura do cliente tem 3309 bytes.

### 5. Testes de acesso

O túnel também precisa barrar quem não deveria entrar. O servidor recusou um cliente sem certificado e outro com um nome (CN) não autorizado. O cliente recusou um servidor cujo certificado não batia com o nome esperado. Por fim, uma mensagem foi e voltou entre os dois Netcat passando pelo túnel.

## Como medi

- Duas máquinas virtuais Ubuntu, cada uma com 2 vCPUs e 1,9 GiB de memória.
- Três cenários, todos em TLS 1.3 com autenticação mútua. **PQC:** ML-KEM-1024 e ML-DSA-65. **RSA 2048:** X25519 e RSA-PSS. **ECC:** X25519 e ECDSA P-256.
- 100 conexões novas por cenário, disparadas por script, reiniciando os processos a cada rodada.
- **Tempo:** do ClientHello até o Finished do cliente, na captura do servidor. **Volume:** bytes dos registros TLS nesse intervalo, nos dois sentidos, sem cabeçalhos Ethernet, IP e TCP. **Tamanho:** arquivos DER dos certificados.

## Resultados

### Tempo de handshake

<figure class="bars" aria-label="Mediana do tempo de handshake em milissegundos">
  <figcaption>Mediana em 100 conexões, em milissegundos</figcaption>
  <div class="bar-row is-pqc" title="PQC: mediana 3,45 ms"><span class="bl">PQC</span><span class="bt"><i style="width:97.5%"></i></span><span class="bv">3,45 ms</span></div>
  <div class="bar-row" title="RSA 2048: mediana 3,54 ms"><span class="bl">RSA 2048</span><span class="bt"><i style="width:100%"></i></span><span class="bv">3,54 ms</span></div>
  <div class="bar-row" title="ECC: mediana 1,43 ms"><span class="bl">ECC</span><span class="bt"><i style="width:40.4%"></i></span><span class="bv">1,43 ms</span></div>
</figure>

<div class="tblwrap"><table class="num">
<thead><tr><th>Cenário</th><th>Mediana</th><th>Média</th><th>Desvio padrão</th></tr></thead>
<tbody>
<tr><td>PQC</td><td>3,45 ms</td><td>8,15 ms</td><td>35,64 ms</td></tr>
<tr><td>RSA 2048</td><td>3,54 ms</td><td>3,76 ms</td><td>0,55 ms</td></tr>
<tr><td>ECC</td><td>1,43 ms</td><td>1,47 ms</td><td>0,16 ms</td></tr>
</tbody></table></div>

Pela mediana, o PQC ficou praticamente empatado com o RSA 2048, e o ECC foi o mais rápido. A média do PQC subiu por causa de algumas rodadas lentas, uma delas com 352 ms, e a coleta não permitiu isolar a causa. Os tempos incluem o registro das chaves de sessão que usei para identificar as mensagens.

### Volume do handshake

<figure class="bars" aria-label="Volume médio por handshake em kilobytes">
  <figcaption>Média por handshake, em kB</figcaption>
  <div class="bar-row is-pqc" title="PQC: 21,55 kB"><span class="bl">PQC</span><span class="bt"><i style="width:100%"></i></span><span class="bv">21,55 kB</span></div>
  <div class="bar-row" title="RSA 2048: 2,91 kB"><span class="bl">RSA 2048</span><span class="bt"><i style="width:13.5%"></i></span><span class="bv">2,91 kB</span></div>
  <div class="bar-row" title="ECC: 1,75 kB"><span class="bl">ECC</span><span class="bt"><i style="width:8.1%"></i></span><span class="bv">1,75 kB</span></div>
</figure>

Foi aqui que o custo apareceu: cerca de 7,4 vezes o volume do RSA 2048 e 12,3 vezes o do ECC para abrir cada conexão. A medida vale só para o handshake e não diz nada sobre o tráfego depois dele.

### Tamanho dos certificados

<figure class="bars" aria-label="Tamanho dos certificados em bytes">
  <figcaption>Certificado do servidor em DER, em bytes</figcaption>
  <div class="bar-row is-pqc" title="PQC: 5542 bytes"><span class="bl">PQC</span><span class="bt"><i style="width:100%"></i></span><span class="bv">5542 B</span></div>
  <div class="bar-row" title="RSA 2048: até 817 bytes"><span class="bl">RSA 2048</span><span class="bt"><i style="width:14.7%"></i></span><span class="bv">≈ 800 B</span></div>
  <div class="bar-row" title="ECC: até 421 bytes"><span class="bl">ECC</span><span class="bt"><i style="width:7.6%"></i></span><span class="bv">≈ 400 B</span></div>
</figure>

Os certificados em ML-DSA-65 têm cerca de 5,5 kB cada, contra 775 a 817 bytes no RSA e 379 a 421 bytes no ECC. Eles explicam parte do volume extra, mas não todo: o handshake também leva as assinaturas das duas pontas e os dados da troca de chaves.

## O que eu levo do projeto

- Dá para ter TLS 1.3 com autenticação mútua totalmente pós-quântica num proxy que já existe, com duas mudanças pequenas: o formato da chave e uma configuração no código.
- O preço está nos bytes de cada conexão nova, não no tempo típico de abertura.
- O próximo passo é medir esse volume extra em serviços com muitas conexões simultâneas ou em links com pouca banda.

<p class="credit">Orientação de Igor Gonzalez Pimenta e coorientação de Anderson Altair Tomkelski.</p>
