import React from 'react';
import { useNavigation } from '../context/NavigationContext';

export default function PaginationControls() {
  const { data, handleManualNavigation } = useNavigation();

  return (
    <div className="pagination" id="pagination">
      <div className="arrow arrow-left">
        <button onClick={() => handleManualNavigation("prev")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>
      </div>
      <div className="arrow arrow-right">
        <button onClick={() => handleManualNavigation("next")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>
      </div>
      <div className="progress-sub-container">
        <div className="progress-sub-background">
          <div className="progress-sub-foreground"></div>
        </div>
      </div>
      <div className="slide-numbers" id="slide-numbers">
        {data.map((_, index) => (
          <div className="item" id={`slide-item-${index}`} key={index}>
            {index + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
