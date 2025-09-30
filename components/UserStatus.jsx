
function UserStatus({ isLoggedIn }) {
  return <p>{isLoggedIn ? "Hoşgeldin!" : "Lütfen giriş yapın"}</p>;
}

export default UserStatus;
