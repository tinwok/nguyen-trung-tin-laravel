import { Link } from "react-router-dom";
function Home() {
  return (
    <div>
      {" "}
      <Link to="/products">
        <span className="hover:text-sky-500 font-bold">
          Go to the Products Page
        </span>
      </Link>
    </div>
  );
}

export default Home;
