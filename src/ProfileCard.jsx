function ProfileCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="profile-img" />

      <h2 className="name">{props.name}</h2>
      <h4 className="role">{props.role}</h4>

      <p className="bio">{props.bio}</p>

      <div className="info">
        <span>📍 {props.location}</span>
        <span>👥 {props.followers}</span>
      </div>

      <div className="skills">
        <strong>Skills:</strong>
        <span>{props.skills}</span>
      </div>

      <button>Follow</button>
    </div>
  );
}

export default ProfileCard;
