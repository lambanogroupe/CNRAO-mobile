import { EventTypeEnum } from "../enum/event-type.enum";
import { ReducerEnum } from "../enum/reducer.enum";
import { SubjectEnum } from "../enum/subject.enum";

export interface EventInterface {
  label: string;
  uri: string;
  type: EventTypeEnum;
  subject?: SubjectEnum;
  text: string;
  reducer?: ReducerEnum;
}
