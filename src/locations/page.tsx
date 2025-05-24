const Locations = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/allLocations`
    );
    const locations = await res.json();
    console.log(locations);
    return <div>Locations</div>;
};
export default Locations;
