/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns:[
            {
                protocol: "https",
                hostname: "orrhlcteoqeaymepsgiw.supabase.co",
                port: '',
                pathname: "/storage/v1/object/public/cabin-images/**"
            }
        ]
    },
    // images: {
    //     unoptimized: true,
    // },
    // output: "export"
};

export default nextConfig;
