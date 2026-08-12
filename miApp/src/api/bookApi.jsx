const getPosts = async () => {
  try {
    const response = await axios.get(
      "https://www.googleapis.com/books/v1/volumes",
      {
        params: {
          q: "harry potter",
        },
      }
    );
    console.log(response.data);
  } catch (error) {
    console.error(error);
    return null;
  } finally {
    console.log("Request completed");
  }
};