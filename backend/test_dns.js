const dns = require('dns');
dns.setServers(['8.8.8.8']); // Use Google's Public DNS

dns.resolveSrv('_mongodb._tcp.ragul.vslorjh.mongodb.net', (err, addresses) => {
    if (err) {
        console.error('SRV Error:', err);
        return;
    }
    console.log('SRV Result:', addresses);
});

dns.resolveTxt('ragul.vslorjh.mongodb.net', (err, addresses) => {
    if (err) {
        console.error('TXT Error:', err);
        return;
    }
    console.log('TXT Result:', addresses);
});
