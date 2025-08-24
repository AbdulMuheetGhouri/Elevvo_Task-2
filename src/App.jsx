import React, { useState } from "react";

const postsData = [
  {
    id: 1,
    title: "Exploring React Hooks",
    category: "Tech",
    description: "An introduction to React hooks and how they simplify state management.",
    date: "Aug 20, 2025",
    image: "https://static.vecteezy.com/system/resources/thumbnails/023/056/329/small_2x/programmer-people-working-laptops-or-smartphones-with-ai-artificial-intelligence-software-engineer-coding-on-laptop-computers-with-technology-icons-and-binary-code-big-data-ai-bot-digital-machine-photo.jpg",
  },
  {
    id: 2,
    title: "Top 10 Travel Destinations",
    category: "Travel",
    description: "Discover the most amazing places to visit in 2025.",
    date: "Aug 18, 2025",
    image: "https://media.istockphoto.com/id/1526986072/photo/airplane-flying-over-tropical-sea-at-sunset.jpg?s=612x612&w=0&k=20&c=Ccvg3BqlqsWTT0Mt0CvHlbwCuRjPAIWaCLMKSl3PCks=",
  },
  {
    id: 3,
    title: "Healthy Food Tips",
    category: "Food",
    description: "Easy and healthy food tips for a balanced lifestyle.",
    date: "Aug 15, 2025",
    image: "https://cdn.pixabay.com/photo/2016/06/29/19/54/healthy-food-1487647_640.jpg",
  },
  {
    id: 4,
    title: "Next.js vs React",
    category: "Tech",
    description: "Comparing Next.js and React for modern web development.",
    date: "Aug 10, 2025",
    image: "https://ares.decipherzone.com/blog-manager/uploads/ckeditor_Next-JS-vs-React-Which-one-to-choose.png",
  },
  {
    id: 5,
    title: "Solo Traveling Guide",
    category: "Travel",
    description: "Tips and tricks for safe and fun solo traveling.",
    date: "Aug 05, 2025",
    image: "https://m.media-amazon.com/images/I/91nuKJszS6L._UF894,1000_QL80_.jpg",
  },
];

export default function BlogHomepage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 3;

  // Filter posts
  const filteredPosts = postsData.filter((post) => {
    const matchCategory = category === "All" || post.category === category;
    const matchSearch = post.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6 text-center shadow-lg">
        <h1 className="text-4xl font-bold">My Personal Blog</h1>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Search and Category Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <input
            type="text"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border rounded-lg w-full md:w-1/2 focus:ring focus:ring-blue-400"
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border rounded-lg focus:ring focus:ring-blue-400"
          >
            <option value="All">All</option>
            <option value="Tech">Tech</option>
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
          </select>
        </div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {currentPosts.length > 0 ? (
            currentPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition"
              >
                <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                  <p className="text-gray-600 mb-3">{post.description}</p>
                  <p className="text-sm text-gray-500">{post.date}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-3">No posts found.</p>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              Prev
            </button>
            <p>
              Page {currentPage} of {totalPages}
            </p>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
