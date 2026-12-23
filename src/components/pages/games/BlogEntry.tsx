import { Grid, Typography } from "@mui/material";
import moment from "moment";
import { Card } from "../../Card";
import styles from "../../../styles/BlogEntry.module.css";
import { BlogEntryData } from "../../../types/BlogPost";
import { useState } from "react";

const BlogEntry: React.FC<{
  isMobile: boolean;
  data: BlogEntryData;
  switchSides: boolean;
  firstEntry: boolean;
}> = ({ isMobile, data, switchSides, firstEntry }) => {
  const displayDate = moment(data.date).format("DD-MM-YYYY");
  const direction = isMobile
    ? "column-reverse"
    : switchSides
      ? "row-reverse"
      : "row";

  return (
    <>
      <Grid
        sx={{
          display: "flex",
          flexDirection: direction,
          paddingTop: !firstEntry ? "5%" : "0%",
        }}
      >
        <GridImage
          isMobile={isMobile}
          image={data.image}
          imageAlt={data.imageAlt}
        />
        <Grid sx={{ width: isMobile ? "100%" : "50%" }}>
          <Typography variant="h4" sx={{ textAlign: "center" }} gutterBottom>
            {displayDate}
          </Typography>
          <Card>
            <Typography
              variant="body1"
              component="p"
              sx={{ textAlign: "justify", width: "90%" }}
            >
              {data.blogText}
            </Typography>
          </Card>
          {!isMobile && (
            <Card>
              <div className={styles.card}>
                <ul className={styles.list}>
                  {data.keyChanges.map((change, index) => (
                    <div key={index}>
                      <li>{change}</li>
                    </div>
                  ))}
                </ul>
              </div>
            </Card>
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default BlogEntry;
const GridImage: React.FC<{
  isMobile: boolean;
  image: string;
  imageAlt: string;
}> = ({ isMobile, image, imageAlt }) => {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  return (
    <Grid
      sx={{
        width: isMobile ? "100%" : "50%",
        paddingY: isMobile ? "1rem" : "",
      }}
    >
      {!image?.trim() || failedImage === image ? (
        <div
          className="flex flex-col items-center justify-center
            rounded-card border border-dashed border-border-light
            p-6 text-center text-text-secondary
            dark:border-border-dark dark:text-text-muted"
        >
          <span className="font-bold">Image unavailable</span>
          <span className="mt-2 text-sm">{imageAlt}</span>
        </div>
      ) : (
        <img
          src={`/${image}`}
          alt={imageAlt}
          onError={() => setFailedImage(image)}
          className="h-auto w-full"
        />
      )}
    </Grid>
  );
};
