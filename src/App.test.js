import {weekly,summary} from "./utils/api";
test("aggregates all three regions",()=>expect(weekly("All")).toEqual([95,117,148,164,143,105,85,77]));
test("computes signed changes",()=>{
  expect(summary(weekly("All"))).toEqual([77,-8,934]);
  expect(summary(weekly("Central"))[1]).toBe(5);
});
