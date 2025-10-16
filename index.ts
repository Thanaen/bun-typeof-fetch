const fetchWithLogging: typeof fetch = async (input, init) => {
    console.log(`Fetching ${input}`);
    const res = await fetch(input, init);
    console.log(`Fetched ${input}`);
    return res;
};

fetchWithLogging("https://dummyjson.com/test").then(() => {
    console.log("Done");
});
