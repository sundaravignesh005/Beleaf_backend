import mongoose from "mongoose";


// for the sample we using only the age naem email 

const userSchema = new mongoose.Schema(
  {  name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    age: {
      type: Number
    
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
