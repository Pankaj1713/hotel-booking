import PropTypes from "prop-types";

const Button = ({
  variant = "primary",
  children,
  className = "",
  disabled = false,
  ...props
}) => {
  const baseStyles =
    "px-6 py-4 rounded-md transition-all ease-in-out duration-300 text-base";
  const variants = {
    primary: "primary-btn text-white hover:opacity-80",
    transparent:
      "rounded-[9px] bg-transparent flex items-center gap-5 transition-colors duration-300 ease-in-out hover:bg-gray-100",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "transparent"]),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Button;
