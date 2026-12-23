export const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "auto" }}>
      {children}
    </div>
  );
};
