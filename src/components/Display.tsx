
import React from "react";

interface Props {
  name: string;
}

const NameDisplay: React.FC<Props> = ({ name }) => {
  return(
    <h2 className="text-3xl font-semibold">{name}</h2>
  ) 
};

export default NameDisplay;
