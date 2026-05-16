export const MainPage = () => {
  return (
    <div className="text-center py-5">
      <h1 className="display-4 fw-bold" style={{ color: "#5d3a3a" }}>
        Добро пожаловать в "Перевал"!
      </h1>
      <p className="lead mt-3">
        Найдите идеальный отель для вашего отдыха
      </p>
      <div className="mt-5">
        <img
          src="images/морской бриз.webp"
          alt="Отель"
          className="img-fluid rounded shadow"
          style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
        />
      </div>
    </div>
  );
};