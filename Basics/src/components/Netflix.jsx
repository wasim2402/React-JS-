import seriesData from "../api/seriesData.json";
import SeriesCard from "./SeriesCard";

const Netflix = () => {
  return (
    <ul>
      {seriesData.map((curElem) => (
        <SeriesCard key={curElem.id} curElem={curElem} />
      ))}
    </ul>
  );
};

export default Netflix;
