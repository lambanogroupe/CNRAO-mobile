import { defineAbility } from "@casl/ability";
import moment from "moment";
import { Action } from "../../enum/actions.enum";
import { SubjectEnum } from "../../enum/subject.enum";

export function createAbility(user: any, quizz: any) {
  const ability = defineAbility((can, cannot) => {
    const age = moment().diff(user.data?.birthday, "years");
    if (user.data?.id) {
      can(Action.Read, SubjectEnum.Profile);
      can(Action.Read, SubjectEnum.Notification);
    }
    if (user.data.sex == "M") {
      can(Action.Read, SubjectEnum.change);
    } else {
      can(Action.Read, SubjectEnum.changef);
    }
    if (user.data?.sex == "F" && user.data?.type == 1) {
      can(Action.Read, SubjectEnum.CancerSein);
      can(Action.Read, SubjectEnum.Mammogaphie);
      can(Action.Read, SubjectEnum.Regle);
      can(Action.Read, SubjectEnum.Depistage);
      can(Action.Read, SubjectEnum.Palpation);
      can(Action.Read, SubjectEnum.Calendrier);
      can(Action.Read, SubjectEnum.calcule);
      can(Action.Read, SubjectEnum.Suivi);
      can(Action.Read, SubjectEnum.centreFemme);
      can(Action.Read, SubjectEnum.RendezVous);
      if (user.data?.is_menopausal) {
        cannot(Action.Read, SubjectEnum.Regle);
      }
      if (age <= 45) {
        cannot(Action.Read, SubjectEnum.Mammogaphie);
      }
      if (age > 45) {
        cannot(Action.Read, SubjectEnum.Depistage);
            }
      if (age <= 20 || quizz.data?.quizzes?.depistage?.je_suis_positive) {
        cannot(Action.Read, SubjectEnum.Calendrier);
        cannot(Action.Read, SubjectEnum.calcule);

      }
    }
    if (user.data?.type == 1 && user.data?.sex == "M") {
      can(Action.Read, SubjectEnum.centreFemme);
    }
    if (user.data?.type == 2 && user.data?.sex == "M" && age >= 40) {
      can(Action.Read, SubjectEnum.CancerProstate);
      can(Action.Read, SubjectEnum.centreHome);
      can(Action.Read, SubjectEnum.Calendrier);
      can(Action.Read, SubjectEnum.Suivi);
      can(Action.Read, SubjectEnum.calcule);
      can(Action.Read, SubjectEnum.RendezVous);
      can(Action.Read, SubjectEnum.change);
    }
    if (user.data?.type == 2 && user.sex == "M") {
      can(Action.Read, SubjectEnum.RendezVous);
    }
    if (user.data?.type == 2 && (user.sex == "F" || 40 > age)) {
      can(Action.Read, SubjectEnum.centreHome);
    }
    if (user.data?.type == 3 && age >= 9) {
      can(Action.Read, SubjectEnum.CancerColUlterus);
      can(Action.Read, SubjectEnum.Calendrier);
      can(Action.Read, SubjectEnum.Suivi);
      can(Action.Read, SubjectEnum.calcule);
      can(Action.Read, SubjectEnum.RendezVous);
      can(Action.Read, SubjectEnum.changef);
    }

    if (user.data?.type == 3) {
      can(Action.Read, SubjectEnum.CancerColUlterus);
      can(Action.Read, SubjectEnum.centreCol);
    }
    if (user.data?.type == 3 && age < 9) {
      cannot(Action.Read, SubjectEnum.Suivi);
    }
    if (user.data?.type == 4 && age >= 50) {
      can(Action.Read, SubjectEnum.Suivi);
      can(Action.Read, SubjectEnum.CancerRectum);
      can(Action.Read, SubjectEnum.Calendrier);
      can(Action.Read, SubjectEnum.Depistage);
      can(Action.Read, SubjectEnum.calcule);
      can(Action.Read, SubjectEnum.RendezVous);
      can(Action.Read, SubjectEnum.centreHomecol);
    }
    if (user.data?.type == 4) {
      can(Action.Read, SubjectEnum.RendezVous);
    }
    if (!user.data?.id || !user.data?.type) {
      can(Action.Read, SubjectEnum.centreHomecol);
      can(Action.Read, SubjectEnum.centreCol);
      can(Action.Read, SubjectEnum.centreHome);
      can(Action.Read, SubjectEnum.centreFemme);
      can(Action.Read, SubjectEnum.centreHome);
    }
  });
  return ability;
}
