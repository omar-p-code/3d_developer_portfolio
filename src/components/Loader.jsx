import { Html, useProgress } from '@react-three/drei';

export default function Loader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          color: 'white',
          fontFamily: 'sans-serif',
          zIndex: 50
        }}
      >
        <div className="spinner-gradient" />
        <p style={{ fontSize: 20, marginTop: 20 }}>
          progress: {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
}