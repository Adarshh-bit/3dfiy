import React from 'react';
import FittingRoom3D from '../components/FittingRoom/FittingRoom3D';
import Controls from '../components/FittingRoom/Controls';

const FittingRoom = ({ avatar, selectedClothing, onClothingSelect }) => {
  return (
    <div>
      <h1>3D Fitting Room</h1>
      <FittingRoom3D avatar={avatar} clothing={selectedClothing} />
      <Controls onSelect={onClothingSelect} />
    </div>
  );
};

export default FittingRoom;