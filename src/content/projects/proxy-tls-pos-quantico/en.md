## Why this project

Almost every secure connection today relies on RSA, elliptic curves or Diffie-Hellman. All three rest on factoring or the discrete logarithm, and a large enough quantum computer running Shor's algorithm could solve those problems in practical time. Symmetric cryptography, like AES, suffers much less: Grover's algorithm only shrinks the security margin.

Quantum computing is a rising technology, and the move to algorithms that resist it is already underway. These algorithms, called post-quantum, run on ordinary computers but are built on problems that stay hard even for a quantum machine. NIST published the first standards in 2024. I wanted to find out, in practice, what it costs to put them in a TLS tunnel where both ends prove who they are.

## Theory in brief

<div class="tblwrap"><table>
<thead><tr><th>Piece</th><th>What it does</th><th>Where it fits</th></tr></thead>
<tbody>
<tr><td><strong>ML-KEM-1024</strong><br><span class="src">FIPS 203</span></td><td>Agrees on a shared secret between both ends using lattices</td><td>TLS key exchange</td></tr>
<tr><td><strong>ML-DSA-65</strong><br><span class="src">FIPS 204</span></td><td>Creates and checks digital signatures, also with lattices</td><td>X.509 certificates and the handshake signature</td></tr>
<tr><td><strong>TLS 1.3 with mTLS</strong><br><span class="src">RFC 8446</span></td><td>Encrypts the connection; with mTLS, both client and server present a certificate</td><td>The tunnel between the proxies</td></tr>
<tr><td><strong>Ghostunnel</strong></td><td>TLS proxy written in Go that protects applications without touching their code</td><td>Both ends of the tunnel</td></tr>
<tr><td><strong>Go's crypto/tls</strong></td><td>Library that implements the TLS Ghostunnel uses</td><td>Where ML-KEM was turned on</td></tr>
</tbody></table></div>

One detail shaped the whole project: ML-KEM alone does not prove who is on the other side of the connection. That is ML-DSA's job, together with certificate validation. So both have to be in place for the authentication to be truly post-quantum.

## Architecture

<figure class="arch" aria-label="Architecture of the tunnel between the two virtual machines">
  <div class="arch-grid">
    <div class="vm vm1" aria-hidden="true"></div>
    <div class="vm vm2" aria-hidden="true"></div>
    <span class="vm-l l1">Client VM</span>
    <div class="node a1"><b>Application</b><span>Netcat client</span></div>
    <div class="vlink t1">local TCP</div>
    <div class="node proxy p1"><b>Ghostunnel</b><span>client mode</span></div>
    <div class="tunnel"><span>TLS 1.3 + mTLS</span><i aria-hidden="true"></i><small>ML-KEM-1024 · ML-DSA-65</small></div>
    <span class="vm-l l2">Server VM</span>
    <div class="node proxy p2"><b>Ghostunnel</b><span>server mode</span></div>
    <div class="vlink t2">local TCP</div>
    <div class="node a2"><b>Backend</b><span>Netcat server</span></div>
  </div>
  <div class="arch-ca"><b>Test CA in ML-DSA-65</b><span>signs the certificates of both ends and stays out of the traffic</span></div>
</figure>

## Implementation

### 1. ML-DSA-65 certificates

With OpenSSL 3.6.0, I checked that ML-DSA was available in the default provider and generated keys for the CA, the client and the server. The CA got a self-signed certificate and then signed each end's certificate from its request.

### 2. First obstacle: the key format

On the first run, Ghostunnel rejected the private keys. OpenSSL stored each key with the seed and the expanded form together, and the loader only accepted the seed. Following the OpenSSL docs, I converted the keys to the seed-only format and bundled each one with its certificate in a single `.pem` file:

```bash
openssl pkey -in key.pem -out key-seed.pem \
  -provparam ml-dsa.output_formats=seed-only
```

### 3. Second obstacle: forcing ML-KEM-1024

Ghostunnel builds its TLS configuration in the `buildConfig` function, in `tls.go`, and it did not pin the key exchange group. Using the support that arrived in Go 1.27, I restricted the connection to TLS 1.3 and ML-KEM-1024:

```go
MinVersion:       tls.VersionTLS13,
MaxVersion:       tls.VersionTLS13,
CurvePreferences: []tls.CurveID{tls.MLKEM1024},
```

I rebuilt it with Go 1.27.1, copied the binary to the second machine and checked that the SHA-256 hash matched on both.

### 4. Proving the tunnel uses what it should

A working connection does not tell you which algorithms it used. So I looked at the packets with TShark and Wireshark:

- In the **ClientHello**, the client offers TLS 1.3 and group 514, which is ML-KEM-1024.
- In the **ServerHello**, the server answers with the same group. That confirms the choice, not just the offer.
- The authentication messages travel encrypted. To open them, I built a diagnostic version of the server with `KeyLogWriter`. Both **CertificateVerify** messages, from client and server, carry scheme 0x0905 (ML-DSA-65). The client's signature is 3309 bytes.

### 5. Access tests

The tunnel also has to keep out whoever should not get in. The server rejected a client with no certificate and another with an unauthorized name (CN). The client rejected a server whose certificate did not match the expected name. Finally, a message went back and forth between the two Netcat instances through the tunnel.

## How I measured

- Two Ubuntu virtual machines, each with 2 vCPUs and 1.9 GiB of memory.
- Three scenarios, all TLS 1.3 with mutual authentication. **PQC:** ML-KEM-1024 and ML-DSA-65. **RSA 2048:** X25519 and RSA-PSS. **ECC:** X25519 and ECDSA P-256.
- 100 new connections per scenario, started by a script, restarting the processes every round.
- **Time:** from the ClientHello to the client's Finished, in the server capture. **Volume:** bytes of TLS records in that interval, both directions, without Ethernet, IP and TCP headers. **Size:** the certificates' DER files.

## Results

### Handshake time

<figure class="bars" aria-label="Median handshake time in milliseconds">
  <figcaption>Median over 100 connections, in milliseconds</figcaption>
  <div class="bar-row is-pqc" title="PQC: median 3.45 ms"><span class="bl">PQC</span><span class="bt"><i style="width:97.5%"></i></span><span class="bv">3.45 ms</span></div>
  <div class="bar-row" title="RSA 2048: median 3.54 ms"><span class="bl">RSA 2048</span><span class="bt"><i style="width:100%"></i></span><span class="bv">3.54 ms</span></div>
  <div class="bar-row" title="ECC: median 1.43 ms"><span class="bl">ECC</span><span class="bt"><i style="width:40.4%"></i></span><span class="bv">1.43 ms</span></div>
</figure>

<div class="tblwrap"><table class="num">
<thead><tr><th>Scenario</th><th>Median</th><th>Mean</th><th>Std. deviation</th></tr></thead>
<tbody>
<tr><td>PQC</td><td>3.45 ms</td><td>8.15 ms</td><td>35.64 ms</td></tr>
<tr><td>RSA 2048</td><td>3.54 ms</td><td>3.76 ms</td><td>0.55 ms</td></tr>
<tr><td>ECC</td><td>1.43 ms</td><td>1.47 ms</td><td>0.16 ms</td></tr>
</tbody></table></div>

By the median, PQC was practically tied with RSA 2048, and ECC was the fastest. The PQC mean went up because of a few slow rounds, one of them at 352 ms, and the data I collected was not enough to isolate the cause. The times include logging the session keys I used to identify the messages.

### Handshake volume

<figure class="bars" aria-label="Average volume per handshake in kilobytes">
  <figcaption>Average per handshake, in kB</figcaption>
  <div class="bar-row is-pqc" title="PQC: 21.55 kB"><span class="bl">PQC</span><span class="bt"><i style="width:100%"></i></span><span class="bv">21.55 kB</span></div>
  <div class="bar-row" title="RSA 2048: 2.91 kB"><span class="bl">RSA 2048</span><span class="bt"><i style="width:13.5%"></i></span><span class="bv">2.91 kB</span></div>
  <div class="bar-row" title="ECC: 1.75 kB"><span class="bl">ECC</span><span class="bt"><i style="width:8.1%"></i></span><span class="bv">1.75 kB</span></div>
</figure>

This is where the cost showed up: about 7.4 times the volume of RSA 2048 and 12.3 times that of ECC to open each connection. The measure covers only the handshake and says nothing about the traffic after it.

### Certificate size

<figure class="bars" aria-label="Certificate size in bytes">
  <figcaption>Server certificate in DER, in bytes</figcaption>
  <div class="bar-row is-pqc" title="PQC: 5542 bytes"><span class="bl">PQC</span><span class="bt"><i style="width:100%"></i></span><span class="bv">5542 B</span></div>
  <div class="bar-row" title="RSA 2048: up to 817 bytes"><span class="bl">RSA 2048</span><span class="bt"><i style="width:14.7%"></i></span><span class="bv">≈ 800 B</span></div>
  <div class="bar-row" title="ECC: up to 421 bytes"><span class="bl">ECC</span><span class="bt"><i style="width:7.6%"></i></span><span class="bv">≈ 400 B</span></div>
</figure>

The ML-DSA-65 certificates are about 5.5 kB each, against 775 to 817 bytes for RSA and 379 to 421 bytes for ECC. They explain part of the extra volume, but not all of it: the handshake also carries the signatures from both ends and the key exchange data.

## What I take from it

- You can get TLS 1.3 with fully post-quantum mutual authentication in an existing proxy with two small changes: the key format and one setting in the code.
- The price is in the bytes of each new connection, not in the typical time to open it.
- The next step is to measure that extra volume in services with many simultaneous connections or on low-bandwidth links.

<p class="credit">Advised by Igor Gonzalez Pimenta and co-advised by Anderson Altair Tomkelski.</p>
