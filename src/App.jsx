import React from "react";
import "../src/index.css";
import ProfileCard from "./components/ProfileCard";

const App = () => {
  return (
    <React.Fragment>
      <div className="flex justify-center items-center my-32 gap-10">
        <ProfileCard
          name="Kate"
          title="Full-Stack Developer"
          imageUrl="./src/assets/ai-avatars-3.webp"
        />
        <ProfileCard
          name="John"
          title="Devops Enginner"
          imageUrl="./src/assets/ai-generated-images-build-user-profile-page_1290175-101.avif"
        />
        <ProfileCard
          name="Andrew"
          title="Network Administrator"
          imageUrl="./src/assets/young-male-character-man-illustration-stylized_1092689-41490.avif"
        />
      </div>
    </React.Fragment>
  );
};

export default App;
