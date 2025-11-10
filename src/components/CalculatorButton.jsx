const Button = ({ value, color, onClick }) => {
  return (
    <>
      <button
        onClick={() => onClick(value)}
        className={`aspect-square rounded-full bg-gray-300 ${color}`}>
        {value}
      </button>
    </>
  );
};
export default Button;
