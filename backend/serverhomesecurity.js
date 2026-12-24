const express = require("express");
const AWS = require("aws-sdk");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

AWS.config.update({   accessKeyId: "",  
 secretAccessKey: "",  
 region: "us-east-1" });

const s3 = new AWS.S3();

const rekognition = new AWS.Rekognition();

const BUCKET = "student-uniform-check-bucket";


// GET UPLOAD URL
app.get("/get-upload-url", async (req, res) => {

  const fileName = `visitor-${Date.now()}.jpg`;

  const params = {
    Bucket: BUCKET,
    Key: fileName,
    Expires: 60,
    ContentType: "image/jpeg"
  };

  const uploadURL = await s3.getSignedUrlPromise(
    "putObject",
    params
  );

  res.send({
    uploadURL,
    fileURL: `https://${BUCKET}.s3.amazonaws.com/${fileName}`,
    fileName
  });

});


// VERIFY PERSON
app.post("/verify-person", async (req, res) => {

  try {

    const { fileName } = req.body;

    // Compare with known faces collection
    const params = {
      CollectionId: "students_collection",
      Image: {
        S3Object: {
          Bucket: BUCKET,
          Name: fileName
        }
      },
      MaxFaces: 1,
      FaceMatchThreshold: 90
    };

    const result = await rekognition.searchFacesByImage(params).promise();

    // CLOUDWATCH LOG
    console.log("Verification Result:", result);

    if (result.FaceMatches.length > 0) {

      res.send({
        allowed: true
      });

    } else {

      res.send({
        allowed: false
      });

    }

  } catch (error) {

    console.log(error);

    res.status(500).send({
      allowed: false
    });

  }

});

app.listen(3000, () => {
  console.log("Server Running on Port 3000");
});
