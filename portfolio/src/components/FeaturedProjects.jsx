import "../Styles.css";
function FeaturedProjects() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Project 1 */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">Project One</h3>
          <p className="text-gray-600 mb-4">
            A brief description of the project goes here.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            View Project
          </a>
        </div>
        {/* Project 2 */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">Project Two</h3>
          <p className="text-gray-600 mb-4">
            A brief description of the project goes here.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            View Project
          </a>
        </div>
        {/* Project 3 */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-semibold mb-2">Project Three</h3>
          <p className="text-gray-600 mb-4">
            A brief description of the project goes here.
          </p>
          <a href="#" className="text-blue-500 hover:underline">
            View Project
          </a>
        </div>
      </div>
    </div>
  );
}

export default FeaturedProjects;
