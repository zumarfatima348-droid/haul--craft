\# TESTING.md



| Test No | Input / Action | Expected Result | Actual Result | Pass/Fail |

|---|---|---|---|---|

| 1 | Empty plan, open planner | Total 0, Service 0 | Total 0 shown | Pass |

| 2 | Add same item again | Quantity increases, no duplicate | Quantity 2, no duplicate | Pass |

| 3 | Add item 4 times | Quantity = 4 (maximum) | Quantity = 4 | Pass |

| 4 | Click + 5th time | Alert Max 4, quantity stays 4 | Alert shown | Pass |

| 5 | Select 2 distinct items | Discount = 0 | Discount 0 | Pass |

| 6 | Select 3 distinct items | Discount = 7% | 7% applied | Pass |

| 7 | Remove 1 from 3 items | Discount removed | Discount 0 | Pass |

| 8 | Search "Load" + Filter Training | Only Load Booking shown | Correct result | Pass |

| 9 | Search "xyz" | "No result found" message | Message shown | Pass |

| 10 | Budget = 0 | Valid, shows Over Budget | Over shown | Pass |

| 11 | Budget blank / negative | Invalid message | Error shown | Pass |

| 12 | Budget = Total | Exactly on budget (orange) | Orange shown | Pass |

| 13 | Submit empty form | Errors beside each field | Errors shown | Pass |

| 14 | Comments > 200 characters | Stops at 200, count 200/200 | Stopped at 200 | Pass |

| 15 | Date before today | Error "Date cannot be past" | Error shown | Pass |

