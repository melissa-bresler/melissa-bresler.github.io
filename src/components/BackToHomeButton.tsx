import CustomButton from "./CustomButton";

export const BackToHomeButton = () => {
  return (
    <CustomButton to="/" variant="back" size="md" className="px-0!">
      ← All games
    </CustomButton>
  );
};
