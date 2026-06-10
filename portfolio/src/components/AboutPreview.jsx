import "../Styles.css";
function AboutPreview() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">About Me</h2>
      <p className="text-gray-600 mb-4">
        A brief introduction about yourself goes here. You can talk about your
        background, skills, and what you're passionate about.
      </p>
      <a href="/about" className="text-blue-500 hover:underline">
        Read More
      </a>
    </div>
  );
}

export default AboutPreview;
