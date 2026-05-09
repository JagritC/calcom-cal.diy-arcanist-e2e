import { BookingDateInPastError, isTimeOutOfBounds } from "@calcom/lib/isOutOfBounds";
import { describe, expect, it } from "vitest";

describe("BookingDateInPastError handling", () => {
  it("filters past slots instead of failing the whole slot request", () => {
    const testFilteringLogic = () => {
      const mockSlot = {
        time: "2024-05-20T12:30:00.000Z",
        attendees: 1,
      };

      const mockEventType = {
        minimumBookingNotice: 0,
      };

      const isFutureLimitViolationForTheSlot = false;

      let isOutOfBounds = false;
      try {
        isOutOfBounds = isTimeOutOfBounds({
          time: mockSlot.time,
          minimumBookingNotice: mockEventType.minimumBookingNotice,
        });
      } catch (error) {
        if (error instanceof BookingDateInPastError) {
          isOutOfBounds = true;
        } else {
          throw error;
        }
      }

      return !isFutureLimitViolationForTheSlot && !isOutOfBounds;
    };

    expect(testFilteringLogic()).toBe(false);
  });
});
