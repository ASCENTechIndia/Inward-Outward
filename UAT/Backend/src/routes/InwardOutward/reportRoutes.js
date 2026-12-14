const express = require("express");
const {
  getEmpDropdown,
  getInwardRegisterReport,
  getFileMovementTrackingList,
  getFileMovementTrackingPopupList,
  getInwardNoClickList,
  getTransferDetailsReport,
  getOutwardRegReport,
  getDirectOutwardRegReport,
} = require("../../controllers/InwardOutward/reportController");
const { getInwardClosePopupData } = require("../../controllers/InwardOutward/inwardController");

const router = express.Router();

router.post("/getEmpDropdown", getEmpDropdown);
router.post("/getInwardRegisterReport", getInwardRegisterReport);

router.post("/getFileMovementTrackingList", getFileMovementTrackingList);
router.post(
  "/getFileMovementTrackingPopupList",
  getFileMovementTrackingPopupList,
);
router.post("/getInwardNoClickList", getInwardNoClickList);
router.post("/getTransferDetailsReport", getTransferDetailsReport);
router.post("/getOutwardRegReport", getOutwardRegReport);
router.post("/getDirectOutwardRegRpt", getDirectOutwardRegReport);

module.exports = router;
