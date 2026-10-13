// Node.js এর বিল্ট-ইন মডিউলগুলো ইম্পোর্ট করা হচ্ছে (কোনো এক্সটার্নাল প্যাকেজ ছাড়া)
const http = require('http');
const fs = require('fs');
const path = require('path');

// যে পোর্টে সার্ভার চলবে (ডিফল্ট: ৩০০০)
const PORT = process.env.PORT || 3000;

// বিভিন্ন ফাইল টাইপের MIME Type ম্যাপিং যাতে ব্রাউজার সঠিকভাবে ফাইল লোড করতে পারে
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.mp4': 'video/mp4',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.apk': 'application/vnd.android.package-archive'
};

// লোকাল এইচটিটিপি সার্ভার তৈরি করা
const server = http.createServer((req, res) => {
    // রিকোয়েস্ট ইউআরএল ডিকোড করা (স্পেস বা বিশেষ অক্ষরের জন্য)
    let decodedUrl = decodeURIComponent(req.url.split('?')[0]);
    
    // রুট পাথ ('/') হলে index.html দেখাবে
    let relativePath = decodedUrl === '/' ? 'index.html' : decodedUrl.replace(/^\/+/, '');
    let filePath = path.join(__dirname, relativePath);

    // সিকিউরিটি চেক: প্রজেক্ট ডিরেক্টরির বাইরের ফাইল যেন রিড না করতে পারে
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('403 Forbidden: অনুমতি নেই');
        return;
    }

    // ফাইলের এক্সটেনশন বের করা
    let extname = String(path.extname(filePath)).toLowerCase();
    let contentType = MIME_TYPES[extname] || 'application/octet-stream';

    // ফাইলটি আছে কিনা চেক করা এবং ক্লায়েন্টকে পাঠানো
    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            // ফাইল না পাওয়া গেলে index.html চেষ্টা করা বা 404 রিটার্ন করা
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 Not Found: ফাইলটি পাওয়া যায়নি');
            return;
        }

        // ফাইল সফলভাবে ব্রাউজারে পাঠানো
        res.writeHead(200, {
            'Content-Type': contentType,
            'Cache-Control': 'no-cache'
        });
        const readStream = fs.createReadStream(filePath);
        readStream.pipe(res);
    });
});

// সার্ভার চালু করা
server.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(`🚀 আর রাজী মাদ্রাসা ওয়েবসাইট সফলভাবে লাইভ হয়েছে!`);
    console.log(`👉 লোকালহোস্ট লিংক: http://localhost:${PORT}`);
    console.log(`=============================================`);
});
