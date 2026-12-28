function UserProfile({ user }) {
  const { name, avatarUrl, role, email } = user;

  return (
    <div className="user-profile">
      <img src={avatarUrl} alt={`${name}'s avatar`} width="38" height="38" />
      <div className="user-profile__text">
        <strong>{name}</strong>
        <span>{role}{email ? ` · ${email}` : ''}</span>
      </div>
    </div>
  );
}

export default UserProfile;
