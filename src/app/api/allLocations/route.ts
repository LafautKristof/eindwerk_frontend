import { NextResponse, NextRequest } from "next/server";
export async function GET(req: NextRequest) {
    // “url” is een WHATWG‐URL, we kunnen er searchParams uithalen:
    const { searchParams } = new URL(req.url);

    // Probeer limit/page uit de params te lezen en naar getallen te parsen
    const limitParam = searchParams.get("limit");
    const pageParam = searchParams.get("page");

    // Converteer naar number of laat null als niet aanwezig
    const limit = limitParam ? parseInt(limitParam, 10) : null;
    const page = pageParam ? parseInt(pageParam, 10) : null;

    // Als limit en page niet gedefinieerd zijn, wil je alles ophalen
    if (limit === null || page === null) {
        // Geen paginering gevraagd → óf dit endpoint gebruikt voor “alles”,
        // óf je kunt backend zelf vragen "geen limit" te geven.
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
        );
        if (!res.ok) {
            return NextResponse.json(
                { error: "Kon locaties niet ophalen" },
                { status: 500 }
            );
        }
        const allLocations = await res.json();
        return NextResponse.json(allLocations);
    }

    // Als hier wel limit & page staan, doe paged fetch
    // Bereken offset: (page−1)*limit
    const offset = (page - 1) * limit;

    // Stuur die limit/offset of page/limit door naar je Laravel‐API.
    // Stel dat Laravel endpoint /api/locations accepteert ?limit=&offset=
    const pagedRes = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations?limit=${limit}&offset=${offset}`
    );
    if (!pagedRes.ok) {
        return NextResponse.json(
            { error: "Kon paged locaties niet ophalen" },
            { status: 500 }
        );
    }
    // Laravel zou idealiter een JSON teruggeven met iets als:
    // { data: [ … 10 items … ], total: 123, page: 2, per_page: 10 }
    const pagedData = await pagedRes.json();
    console.log("met parmams");
    return NextResponse.json(pagedData);
}
