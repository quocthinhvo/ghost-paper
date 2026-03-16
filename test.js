require('dotenv').config();
const GhostAdminAPI = require('@tryghost/admin-api');

const adminApi = new GhostAdminAPI({
    url: process.env.GHOST_API_URL,
    key: process.env.GHOST_ADMIN_API_KEY,
    version: "v5.0"
});

async function run() {
    try {
        const posts = await adminApi.posts.browse({limit: 'all', include: 'email'});
        const withEmail = posts.filter(p => p.email);
        console.log(`Found ${withEmail.length} posts with email data out of ${posts.length}`);
        if (withEmail.length > 0) {
           console.log("Example email data:", withEmail[0].email);
        }
    } catch(e) {
        console.error(e);
    }
}
run();
