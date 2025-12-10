import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

const ProfileCard = ({ name, title, imageUrl }) => {
  return (
    <React.Fragment>
      <Card sx={{ width: 350 }} className="shadow-2xl">
        <CardMedia sx={{ height: 350 }} image={imageUrl} />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {name}
          </Typography>
          <Typography variant="body2">{title}</Typography>
        </CardContent>
      </Card>
    </React.Fragment>
  );
};
export default ProfileCard;

// Without MaterialUI
// const ProfileCard = ({ name, title, imageUrl }) => {
//   return (
//     <React.Fragment>
//       <div className="rounded-2xl border-none  mx-4 shadow-2xl">
//         <h1 className="text-3xl text-center font-medium text-[#222222]">
//           {name}
//         </h1>
//         <p className="text-lg mt-2 font-mono">{title}</p>
//         <img
//           src={imageUrl}
//           alt="ProfileImg"
//           className="max-w-80 w-80 rounded-b-2xl"
//         />
//       </div>
//     </React.Fragment>
//   );
// };

// export default ProfileCard;
