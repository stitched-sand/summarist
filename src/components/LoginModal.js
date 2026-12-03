export default function LoginModal({ onClose }) {
  return (
    <div className="login__overlay" onClick={onClose}>
      <div 
      className="login__modal"
      onClick={(event) => event.stopPropagation()}
      >
        <button className="login__close" onClick={onClose}>X</button>
        <h2>Log in to Summarist</h2>
        <button className="login__guest">Login as a Guest</button>
        <div className="login__divider">
          <span>or</span>
        </div>
        <button className="login__google">Login with Google</button>
        <div className="login__divider">
          <span>or</span>
        </div>
        <form>
          <input type="email" placeholder="Email address" />
          <input type="password" placeholder="password" />
          <button type="submit" className="login__submit">
            Login
          </button>
        </form>
        <a href="#" className="login__forgot">
          Forgot your password?
        </a>
        <div className="login__signup--wrapper">
        <a href="#" className="login__signup">
          Don't have an account?
        </a>
        </div>
        
      </div>
    </div>
  );
}
