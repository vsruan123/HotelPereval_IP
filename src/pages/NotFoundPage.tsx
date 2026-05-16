import { Link } from "react-router-dom";

export const NotFoundPage = () => {
  return (
    <div className="text-center py-5">
      <h1 className="display-1" style={{ color: "#5d3a3a" }}>
        404
      </h1>
      <h2 className="mb-4">Страница не найдена</h2>
      <Link to="/" className="btn btn-primary">
        Вернуться на главную
      </Link>
    </div>
  );
};