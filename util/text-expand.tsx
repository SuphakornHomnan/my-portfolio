import { useState, Fragment, FC, MouseEvent } from "react";

interface TruncateDescriptionProps {
  description: string | undefined | null;
  maxLength: number;
  isTruncated: boolean;
}

export const truncateDescription = ({
  description,
  maxLength,
  isTruncated,
}: TruncateDescriptionProps): string => {
  if (description === undefined || description === null) {
    return "";
  }
  if (description.length <= maxLength) {
    return description;
  }

  return isTruncated ? `${description.slice(0, maxLength)}` : description;
};

interface TextExpandProps {
  text: string;
  maxLength: number;
  className?: string;
}

export const TextExpand: FC<TextExpandProps> = ({ text, maxLength, className }) => {
  const [isTruncated, setIsTruncated] = useState(true);

  const toggleTruncate = () => setIsTruncated(!isTruncated);

  const linkText = isTruncated ? "more" : "less";
  const showLink = text.length > maxLength && isTruncated;

  return (
    <div className={className}>
      <p style={{ display: "inline" }}>
        {truncateDescription({ description: text, maxLength, isTruncated })}
      </p>
      {showLink && (
        <button
          onClick={toggleTruncate}
          style={{ color: "#06B2F7", marginLeft: "5px" }}
          onMouseEnter={(e: MouseEvent<HTMLButtonElement>) =>
            ((e.target as HTMLButtonElement).style.color = "#FFFFFF")
          }
          onMouseLeave={(e: MouseEvent<HTMLButtonElement>) =>
            ((e.target as HTMLButtonElement).style.color = "#06B2F7")
          }
        >
          ...See {linkText}
        </button>
      )}
    </div>
  );
};

interface DescriptionExpandProps {
  description: string;
}

export const DescriptionExpand: FC<DescriptionExpandProps> = ({ description }) => {
  const [isTruncated, setIsTruncated] = useState(true);

  const toggleTruncate = () => setIsTruncated(!isTruncated);

  return (
    <p className="text-xs text-zinc-50 lg:text-sm">
      {isTruncated ? (
        <>
          <button
            onClick={toggleTruncate}
            style={{ color: "#06B2F7", marginLeft: "5px" }}
            onMouseEnter={(e: MouseEvent<HTMLButtonElement>) =>
              ((e.target as HTMLButtonElement).style.color = "#FFFFFF")
            }
            onMouseLeave={(e: MouseEvent<HTMLButtonElement>) =>
              ((e.target as HTMLButtonElement).style.color = "#06B2F7")
            }
            type="button"
          >
            ...See More
          </button>
        </>
      ) : (
        description.split("\n").map((line, index) => (
          <Fragment key={index}>
            {line.trim()}
            <br />
          </Fragment>
        ))
      )}
    </p>
  );
};
