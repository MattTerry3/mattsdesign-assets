#!/bin/bash
# How mattsdesign.com resolves on public and "security filtering" DNS servers (corporate filters often work like the filtering ones)
sudo apt-get -qq install -y dnsutils >/dev/null 2>&1 || true
R="8.8.8.8 1.1.1.1 1.1.1.2 1.1.1.3 9.9.9.9 149.112.112.112 208.67.222.222 208.67.222.123 185.228.168.9 185.228.168.168 94.140.14.14 76.76.2.2"
for h in mattsdesign.com www.mattsdesign.com assets.mattsdesign.com; do
  echo "##### $h"
  for r in $R; do printf "%-16s " $r; dig +time=3 +tries=1 @$r $h A | awk '/status:/{s=$6} /^[^;].*IN\t(A|CNAME)/{a=a" "$5} END{print s, a}'; done
done
echo "##### NS / SOA / DNSSEC"
dig +short NS mattsdesign.com @8.8.8.8; dig +short SOA mattsdesign.com @8.8.8.8; dig +short DS mattsdesign.com @8.8.8.8; dig mattsdesign.com A +dnssec @8.8.8.8 | grep -E "flags|status"
dig +short AAAA mattsdesign.com @8.8.8.8; dig +short CAA mattsdesign.com @8.8.8.8
echo "##### whois created"; whois mattsdesign.com 2>/dev/null | grep -iE "creation|registrar:" | head -3 || true
