import mongoose, { Schema, Document } from "mongoose";

export interface MessageDocument extends Document {
  chatId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  content?: string;
  image?: string;
  replyTo?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const messageSchema = new Schema<MessageDocument>(
  {
    chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String },
    image: { type: String },
    replyTo: { type: Schema.Types.ObjectId, ref: "Message", default: null },
  },
  {
    timestamps: true,
  },
);

const MessageModel = mongoose.model<MessageDocument>("Message", messageSchema);
export default MessageModel;
