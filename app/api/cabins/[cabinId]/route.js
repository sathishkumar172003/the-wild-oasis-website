import { getCabin, getSettings } from "@/app/_lib/data-service";

export async function GET(request, {params}) {
    const {cabinId} = params;

    try {
        const cabin = await getCabin(cabinId);
        const settings = await getSettings();
        return Response.json({
            data: {
                cabin,
                settings
            }
        });
    }catch(err) {
        return Response.json({
            status: "error",
            message: "Something went wrong"
        });
    }

}