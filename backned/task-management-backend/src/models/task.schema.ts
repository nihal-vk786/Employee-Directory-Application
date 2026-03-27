import { Schema, model, Document } from "mongoose";
import { TaskStatus, ITaskDocument } from "@/types/task.types";

const TaskSchema = new Schema<ITaskDocument>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    status: {
      type: String,
      required: true,
      enum: Object.values(TaskStatus),
      default: TaskStatus.PENDING,
    },
    dueDate: { type: Date, required: true },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id.toString();
       delete (ret as any)._id;
       delete (ret as any).__v;
      },
    },
  }
);

export const TaskModel = model<ITaskDocument>("Task", TaskSchema);
