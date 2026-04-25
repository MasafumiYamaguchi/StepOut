import "./ui/styles/DetailMenu.css";

type DetailMenuProps = {
  isDetailMenuOpen: boolean;
  selectedDate: string | null;
  onClose: () => void;
};

const DetailMenu = ({
  isDetailMenuOpen,
  selectedDate,
  onClose,
}: DetailMenuProps) => {
  const formattedDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString("ja-JP", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short",
      })
    : null;

  return (
    <>
      {isDetailMenuOpen && (
        <label
          className="close-icon"
          htmlFor="detail-menu-toggle"
          onClick={onClose}
        >
          <span className="close-button"></span>
          <span className="close-button"></span>
        </label>
      )}
      <div
        className={`detail-menu ${isDetailMenuOpen ? "detail-menu-shown" : "detail-menu-hidden"}`}
      >
        {formattedDate ? (
          <p className="date">{formattedDate}</p>
        ) : (
          <p>日付を選択してください</p>
        )}
      </div>
    </>
  );
};

export default DetailMenu;
