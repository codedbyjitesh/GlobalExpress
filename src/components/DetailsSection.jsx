import React from 'react';
import { useNavigation } from '../context/NavigationContext';

export default function DetailsSection() {
  const { evenDetails, oddDetails } = useNavigation();

  return (
    <>
      {/* Details layout - Double buffered for slide transition */}
      <div className="details" id="details-even">
        <div className="place-box">
          <div className="text">{evenDetails.place}</div>
        </div>
        <div className="title-box-1">
          <div className="title-1">{evenDetails.title}</div>
        </div>
        <div className="title-box-2">
          <div className="title-2">{evenDetails.title2}</div>
        </div>
        <div className="desc">{evenDetails.description}</div>
        <div className="cta">
          <button className="bookmark">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button className="discover">Discover Location</button>
        </div>
      </div>

      <div className="details" id="details-odd">
        <div className="place-box">
          <div className="text">{oddDetails.place}</div>
        </div>
        <div className="title-box-1">
          <div className="title-1">{oddDetails.title}</div>
        </div>
        <div className="title-box-2">
          <div className="title-2">{oddDetails.title2}</div>
        </div>
        <div className="desc">{oddDetails.description}</div>
        <div className="cta">
          <button className="bookmark">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M6.32 2.577a49.255 49.255 0 0111.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 01-1.085.67L12 18.089l-7.165 3.583A.75.75 0 013.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button className="discover">Discover Location</button>
        </div>
      </div>
    </>
  );
}
