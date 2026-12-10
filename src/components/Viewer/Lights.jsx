export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <hemisphereLight intensity={0.45} groundColor="#444444" color="#ffffff" />
      <directionalLight position={[5, 8, 5]} intensity={1.35} castShadow />
      <directionalLight position={[-4, 3, -2]} intensity={0.55} />
    </>
  );
}