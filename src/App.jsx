import ProfileCard from "./profileCard";
import "./App.css";
import image1 from "./assets/download.jfif";
import image2 from "./assets/images (1).jfif";
import image3 from "./assets/images.jfif";

function App() {
  return (
    <div className="container">
      <ProfileCard
        name="Nusrath Beegum"
        role="Frontend Developer"
        image={image1}
        bio="Passionate building UI"
        location="Kasaragod"
        followers="1.2K"
        skills="React, Redux, JS"
      />

      <ProfileCard
        name="Khadeeja Marjana"
        role="UI Designer"
        image={image2}
        bio="modern designer"
        location="Mangalore"
        followers="2.5K"
        skills="Figma, UI/UX"
      />

      <ProfileCard
        name="Jouharul Jalal"
        role="Backend Developer"
        image={image3}
        bio="Loves APIs and databases"
        location="Kannur"
        followers="900"
        skills="Node.js, MongoDB"
      />
    </div>
  );
}

export default App;
