export default function ProfileInfo({ username, bio, avatarEmoji }) {
  return (
    <section className="profile-info">
      <div className="profile-text">
        <p className="profile-username">{username}</p>
        <p className="profile-bio">{bio}</p>
      </div>
      <div className="profile-avatar">{avatarEmoji}</div>
    </section>
  )
}
