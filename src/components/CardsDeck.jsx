import React from 'react';
import { useNavigation } from '../context/NavigationContext';

export default function CardsDeck() {
  const { data } = useNavigation();

  return (
    <div id="demo">
      {data.map((item, index) => (
        <React.Fragment key={index}>
          <div
            className="card"
            id={`card${index}`}
            style={{ backgroundImage: `url(${item.image})` }}
          ></div>
          <div className="card-content" id={`card-content-${index}`}>
            <div className="content-start"></div>
            <div className="content-place">{item.place}</div>
            <div className="content-title-1">{item.title}</div>
            <div className="content-title-2">{item.title2}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
