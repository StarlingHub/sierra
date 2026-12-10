const COUPON_CONFIG = {
  defaultButtons: {
    spitcup: {
      0: "pl_U2XP3EjP2PxaWQ",
      1: "pl_U2XeFFrnNsUoDJ",
      2: "pl_U2XfBvstJO2ocB"
    },
    vomitbag: {
      0: "pl_U5DwZx1gnpUsee",
      1: "pl_U5DxJH8njo6ZO5",
      2: "pl_U5DxnDdKMSRpJd"
    }
  },

  coupons: {
     "SIMRAN": {
      creatorName: "SIMRAN",
      active: true,
      startDate: "2026-12-09",
      endDate: "2027-12-31",
      products: ["vomitbag"],
      discountLabel: "Special Discount",
      prices: {
        vomitbag: { 0: 411, 1: 811, 2: 1571 }
      },
      buttons: {
        vomitbag: {
          0: "pl_UAOKTsnVa1sAO0",
          1: "pl_UAOQHVh9NRt2bh",
          2: "pl_UAORFJuFy8H0t5"
        }
      }
    }
  }
};
