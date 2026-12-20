import { describe, expect, it } from "vitest";
import { acceptVacancy } from "@/lib/vacancy-rules";

const base = { title: "Constable Recruitment 2027", organization: "Staff Selection Commission", posts: "2,500 posts", last_date: "2027-01-10", official_url: "https://ssc.gov.in/notice", apply_from: null };
const today = "2026-12-20";

describe("Vacancy updates", () => {
  it("keeps an open vacancy from an official website", () => {
    expect(acceptVacancy(base, today)).toEqual(base);
  });

  it("shows only new vacancies: a passed last date is dropped", () => {
    expect(acceptVacancy({ ...base, last_date: "2026-12-19" }, today)).toBeNull();
    expect(acceptVacancy({ ...base, last_date: today }, today)).not.toBeNull();
  });

  it("drops wrong information: unofficial links and invalid dates", () => {
    expect(acceptVacancy({ ...base, official_url: "https://sarkari-jobs.example.com/ssc" }, today)).toBeNull();
    expect(acceptVacancy({ ...base, official_url: "http://ssc.gov.in/notice" }, today)).toBeNull();
    expect(acceptVacancy({ ...base, official_url: "https://ssc.gov.in.fake.com/notice" }, today)).toBeNull();
    expect(acceptVacancy({ ...base, last_date: "soon" }, today)).toBeNull();
    expect(acceptVacancy({ ...base, last_date: "2027-02-31" }, today)).toBeNull();
  });

  it("keeps an upcoming vacancy with its opening date, and ignores an unconfirmed one", () => {
    expect(acceptVacancy({ ...base, apply_from: "2026-12-28" }, today)?.apply_from).toBe("2026-12-28");
    expect(acceptVacancy({ ...base, apply_from: "" }, today)?.apply_from).toBeNull();
    expect(acceptVacancy({ ...base, apply_from: "2027-03-01" }, today)?.apply_from).toBeNull();
  });

  it("removes citation markup from titles", () => {
    expect(acceptVacancy({ ...base, title: "CDS Exam (I) 2027. ([upsc.gov.in](https://upsc.gov.in/x.pdf))" }, today)?.title).toBe("CDS Exam (I) 2027");
  });
});
