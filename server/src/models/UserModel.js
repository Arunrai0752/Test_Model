import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: [100, "Full name cannot exceed 100 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please fill a valid email address"]
    },
    phonenumber: {
      type: String,
      trim: true,
      match: [/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/, "Please fill a valid phone number"]
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false // Never return password in queries
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other", "N/A"],
      default: "N/A"
    },
    address: {
      type: String,
      default: "N/A",
      trim: true,
      maxlength: [200, "Address cannot exceed 200 characters"]
    },
    city: {
      type: String,
      default: "N/A",
      trim: true
    },
    state: {
      type: String,
      default: "N/A",
      trim: true
    },
    district: {
      type: String,
      default: "N/A",
      trim: true
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Suspended"],
      default: "Active"
    },
    photo: {
      type: String,
      default: "",
      validate: {
        validator: function(v) {
        
          return v === "" || /^(ftp|http|https):\/\/[^ "]+$/.test(v);
        },
        message: props => `${props.value} is not a valid URL for photo`
      }
    },
    lastLogin: {
      type: Date
    },
   
    
  },
  {
    timestamps: true,
  }
);

userSchema.virtual("initials").get(function() {
  return this.fullName
    .split(" ")
    .map(name => name[0])
    .join("")
    .toUpperCase();
});

const User = mongoose.model("User", userSchema);

export default User;