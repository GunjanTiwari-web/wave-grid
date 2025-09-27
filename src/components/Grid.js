import React, { useState, useEffect } from 'react';
import './Grid.css';

const Grid = () => {
  const ROWS = 15;
  const COLS = 20;
  const [animationTime, setAnimationTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const colorSets = {
    green: ['#00FF00', '#32CD32', '#00FF32', '#00FF7F', '#00FA54', '#39FF14', '#00FF80'],
    red: ['#FF0000', '#FF3333', '#FF6666', '#FF4444', '#FF1111', '#FF5555', '#FF2222'],
    purple: ['#8A2BE2', '#9932CC', '#9400D3', '#8B00FF', '#7B68EE', '#6A5ACD', '#9370DB']
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => setAnimationTime(prev => prev + 0.1), 50);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getWaveColor = (row, col, wave) => {
    const waveSpeed = 0.5;
    const waveLength = 8;
    const bounceTime = 40;
    const phaseOffset = wave === 'green' ? 0 : wave === 'red' ? 10 : 20;

    const bounceProgress = ((animationTime + phaseOffset) * waveSpeed) % bounceTime;
    const normalizedProgress = bounceProgress / bounceTime;

    let wavePosition;
    if (normalizedProgress < 0.5) {
      wavePosition = normalizedProgress * 2 * COLS;
    } else {
      wavePosition = COLS - ((normalizedProgress - 0.5) * 2 * COLS);
    }

    const distance = Math.abs(col - wavePosition);
    const waveIntensity = Math.max(0, 1 - distance / waveLength);

    if (waveIntensity > 0.1) {
      const colorSet = colorSets[wave];
      const colorIndex = (col + Math.floor(animationTime * 2)) % colorSet.length;
      const baseColor = colorSet[colorIndex];
      const [r, g, b] = baseColor.match(/\w\w/g).map(c => parseInt(c, 16));
      const opacity = waveIntensity * 0.9 + 0.1;
      return `rgba(${r},${g},${b},${opacity})`;
    }

    return null;
  };

  const getCellColor = (row, col) => {
    return (
      getWaveColor(row, col, 'green') ||
      getWaveColor(row, col, 'red') ||
      getWaveColor(row, col, 'purple') ||
      '#1a1a1a'
    );
  };

  const toggleAnimation = () => setIsPlaying(!isPlaying);
  const resetAnimation = () => setAnimationTime(0);

  return (
    <div className="grid-container-wrapper" style={{ '--rows': ROWS, '--cols': COLS }}>
      <div className="grid-header">
        <h1 className="grid-title">Color Wave Grid</h1>
        <p className="grid-subtitle">RainBow pattern</p>
      </div>

      <div className="grid-controls">
        <button className="btn toggle-btn" onClick={toggleAnimation}>
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>
        <button className="btn reset-btn" onClick={resetAnimation}>🔄 Reset</button>
      </div>

      <div className="grid-wrapper">
        <div className="grid">
          {Array.from({ length: ROWS }, (_, row) =>
            Array.from({ length: COLS }, (_, col) => (
              <div
                key={`${row}-${col}`}
                className="grid-cell"
                style={{ backgroundColor: getCellColor(row, col) }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Grid;
