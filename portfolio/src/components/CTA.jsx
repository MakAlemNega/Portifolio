import "../Styles.css";
function CTA() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">
        Interested in working together?
      </h2>
      <p className="text-gray-600 mb-4">
        If you're looking for a passionate and skilled developer to bring your
        projects to life, let's connect! I'm always open to new opportunities
        and collaborations.
      </p>
      <a href="/contact" className="text-blue-500 hover:underline">
        Get in Touch
      </a>
    </div>
  );
}

export default CTA;
