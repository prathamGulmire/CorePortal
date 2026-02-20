import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageEnglishService {

  constructor() { }

  GetlanguageEnglishList() {
    var data = [
      {
        ConfirmForPurchase: "Prospectus is already Purchased by Student,Do you still want to Edit Fees?",
        ConfirmForLock: "Do you want to Lock Record?",
        AlertForSuccess: "Submitted Successfully.",
        AlertForDelete: "Deleted Successfully.",
        ConfirmForDelete: "Are you sure,do you want to delete?",
        AlertForDataNotFound: "There are no records.",
        AlertForApplied: "Applied Successfully.",
        NoteForListPageDoubleclick: "Double click to select the record.",//"Double click on the record to update.",
        NoteForListAddNew: "Click on '+' Button to Add New record.",//"Double click on the record to proceed further.",
        ErrorAlertTitle: "Error",
        InformationAlertTitle: "Information",
        ConfirmAlertTitle: "Alert",
        WarningAlertTitle: "Warning",
        Continue: "Continue",
        Back: "Back",
        Show: "Show",
        View: "View",
        All: "All",
        Export: "Export",
        AddRow: "AddRow",
        AddtoList: "Add to List",
        AddQuetionAnswer: "Add Question Answer",
        InsertNewRecord: "Insert New Record",
        InsertNew: "Insert New",
        CheckAll: "Check All",
        UnCheckAll: "UnCheck All ",
        ViewHallTicket: "View Hall Ticket ",
        AddNextRoundSchedule: "Add Next Round Schedule",
        PrintReceipt: "Print Receipt",
        ShowDetails: "Show Details",
        PrintAdmissionForm: "Print Admission Form",
        PrintEnrollmentForm: "Print Enrollment Form",
        Absent: [{
          "name": "Absent",
          "placeholder": "Enter Absent",
          "iNote": ""
        }],
        AbsentNote: [{
          "name": "Enter N For Mark Student As Absent",
          "placeholder": "",
          "iNote": ""
        }],
        FullNameNote: [{
          "name": "(Note : Enter Name As Per Previous Qualifying Mark Sheet.)",
          "placeholder": "Enter Name As Per Previous Qualifying Mark Sheet.",
          "iNote": ""
        }],
        AcademicInstance: [{
          "name": "Academic Instance",
          "placeholder": "Enter Academic Instance",
          "iNote": ""
        }],
        AcademicPattern: [{
          "name": "Academic Pattern",
          "placeholder": "Enter Academic Pattern",
          "iNote": ""
        }],
        AcademicSchedule: [{
          "name": "Academic Schedule",
          "placeholder": "Enter Academic Schedule",
          "iNote": ""
        }],
        AcademicYear: [{
          "name": "Academic Year",
          "placeholder": "Enter Academic Year",
          "iNote": ""
        }],
        AdmissionMonth: [{
          "name": "Admission Month",
          "placeholder": "Enter Admission Month",
          "iNote": ""
        }],
        AccessibleName: [{
          "name": "Accessible Name",
          "placeholder": "Enter Accessible Name",
          "iNote": ""
        }],
        AccreditationBody: [{
          "name": "Accreditation Body",
          "placeholder": "Enter Accreditation Body",
          "iNote": ""
        }],
        AccreditationGrade: [{
          "name": "Accreditation Grade",
          "placeholder": "Enter Accreditation Grade",
          "iNote": ""
        }],
        Active: [{
          "name": "Active",
          "placeholder": "Enter Active",
          "iNote": ""
        }],
        Activity: [{
          "name": "Activity",
          "placeholder": "Enter Activity",
          "iNote": ""
        }],
        ActivityName: [{
          "name": "Activity Name",
          "placeholder": "Enter Activity Name",
          "iNote": ""
        }],
        ActivityMaxMarks: [{
          "name": "Activity Max. Marks",
          "placeholder": "Enter Activity Max. Marks",
          "iNote": ""
        }],
        AddBalanceMarksinGrandTotal: [{
          "name": "Add Balance Marks in Grand Total",
          "placeholder": "Enter Add Balance Marks in Grand Total",
          "iNote": ""
        }],
        AddCourse: [{
          "name": "Add Course",
          "placeholder": "Add Course",
          "iNote": ""
        }],
        AddCoursefromOtherSemPart: [{
          "name": "Add Course from Other Sem/Part",
          "placeholder": "Add Course from Other Sem/Part",
          "iNote": ""
        }],
        AddFees: [{
          "name": "Add Fees",
          "placeholder": "Add Fees",
          "iNote": ""
        }],
        AddInfo: [{
          "name": "Add Info",
          "placeholder": "Add Info",
          "iNote": ""
        }],
        AddNew: "Add New",
        //AddNew: [{
        //    "name": "Add New",
        //    "placeholder": "Add New",
        //    "iNote": ""
        //}],
        AddProgramCGPAGrade: [{
          "name": "Add Program CGPA Grade",
          "placeholder": "Add Program CGPA Grade",
          "iNote": ""
        }],
        AddProgramClass: [{
          "name": "Add Program Class",
          "placeholder": "Add Program Class",
          "iNote": ""
        }],
        TrainingType: [{
          "name": "Training Type",
          "placeholder": "Enter Training Type",
          "iNote": ""
        }],
        OrganizedBy: [{
          "name": "Organized By",
          "placeholder": "Enter Organized",
          "iNote": ""
        }],
        NameOfProgram: [{
          "name": "Name Of Program",
          "placeholder": "Enter Program Name",
          "iNote": ""
        }],
        //Level: [{
        //    "name": "Level",
        //    "placeholder": "Enter Level",
        //    "iNote": ""
        //}],

        AddProgramGrade: [{
          "name": "Add Program Grade",
          "placeholder": "Add Program Grade",
          "iNote": ""
        }],

        AdditionFactor: [{
          "name": "Addition Factor",
          "placeholder": "Enter Addition Factor",
          "iNote": ""
        }],
        AdditionalCopiesPercentageForPrinting: [{
          "name": "Additional Copies For Printing",
          "placeholder": "Enter Additional Copies For Printing",
          "iNote": ""
        }],

        Address: [{
          "name": "Address",
          "placeholder": "Enter Address",
          "iNote": ""
        }],
        Address1: [{
          "name": "Address 1",
          "placeholder": "Enter Address 1",
          "iNote": ""
        }],
        Address2: [{
          "name": "Address 2",
          "placeholder": "Enter Address 2",
          "iNote": ""
        }],
        Address3: [{
          "name": "Address 3",
          "placeholder": "Enter Address 3",
          "iNote": ""
        }],
        Admissionat2ndLevelApplicable: [{
          "name": "Admission at 2nd Level Applicable",
          "placeholder": "Enter Admission at 2nd Level Applicable",
          "iNote": ""
        }],
        AdmissionCategory: [{
          "name": "Admission Category",
          "placeholder": "Enter Admission Category",
          "iNote": ""
        }],
        AdmissionDetail: [{
          "name": "Admission Detail",
          "placeholder": "Enter Admission Detail",
          "iNote": ""
        }],
        AdmissionFeesDetail: [{
          "name": "Admission Fees Detail",
          "placeholder": "Enter Admission Fees Detail",
          "iNote": ""
        }],
        AdmissionType: [{
          "name": "Admission Type",
          "placeholder": "Enter Admission Type",
          "iNote": ""
        }],
        AdmittedCategory: [{
          "name": "Admitted Category",
          "placeholder": "Enter Admitted Category",
          "iNote": ""
        }],
        AggregatePer: [{
          "name": "Aggregate % (0= Not Applicable)",
          "placeholder": "Enter Aggregate Percentage (0= Not Applicable)",
          "iNote": ""
        }],

        //All: [{
        //    "name": "All",
        //    "placeholder": "",
        //    "iNote": ""
        //}],
        AllCoursesCategoriestoMarksFail: [{
          "name": "Mark All Courses/Categories as Fail ",
          "placeholder": "Enter Mark All Courses/Categories as Fail ",
          "iNote": ""
        }],
        Allot: [{
          "name": "Allot",
          "placeholder": "Allot",
          "iNote": ""
        }],
        Allotment: "Allotment",
        //    [{
        //    "name": "Allotment",
        //    "placeholder": "Allotment",
        //    "iNote": ""
        //}],
        AllottedCollege: [{
          "name": "Allotted College",
          "placeholder": "Allotted College",
          "iNote": ""
        }],
        AlreadyExist: [{
          "name": "Already Exist",
          "placeholder": "Already Exist",
          "iNote": ""
        }],
        Amount: [{
          "name": "Amount",
          "placeholder": "Amount",
          "iNote": ""
        }],
        Appeared: [{
          "name": "Appeared",
          "placeholder": "Appeared",
          "iNote": ""
        }],
        Appearing: [{
          "name": "Appearing",
          "placeholder": "Appearing",
          "iNote": ""
        }],
        ApplicableifWholeSemPartPass: [{
          "name": "Applicable if Whole Sem/Part Pass",
          "placeholder": "Enter Applicable if Whole Sem/Part Pass",
          "iNote": ""
        }],
        ApplicabletoAllBranches: [{
          "name": "Applicable to All Branches",
          "placeholder": "Applicable to All Branches",
          "iNote": ""
        }],
        ApplicationNo: [{
          "name": "Application No.",
          "placeholder": "Enter Application No.",
          "iNote": ""
        }],
        ApplicationStatus: [{
          "name": "Application Status",
          "placeholder": "Enter Application Status",
          "iNote": ""
        }],
        ApplicationType: [{
          "name": "Application Type",
          "placeholder": "Enter Application Type",
          "iNote": ""
        }],
        AppliedBranchwise: [{
          "name": "Applied Branchwise",
          "placeholder": "Enter Applied Branchwise",
          "iNote": ""
        }],
        ApplyBothExamWithinPart: [{
          "name": "Apply Both Exam Within Part",
          "placeholder": "Enter Apply Both Exam Within Part",
          "iNote": ""
        }],
        Apply: [{
          "name": "Apply",
          "placeholder": "Enter Apply",
          "iNote": ""
        }],
        ApplyFor: [{
          "name": "Apply For",
          "placeholder": "Enter Apply For",
          "iNote": ""
        }],
        ApplyForImprovement: [{
          "name": "Apply For Improvement",
          "placeholder": "Enter Apply For Improvement",
          "iNote": ""
        }],
        ApplyType: [{
          "name": "Apply Type",
          "placeholder": "Enter Apply Type",
          "iNote": ""
        }],
        AppointChairman: [{
          "name": "Appoint as Chairman",
          "placeholder": "Enter Appoint as Chairman",
          "iNote": ""
        }],
        AppointConveyor: [{
          "name": "Appoint as Conveyor",
          "placeholder": "Enter Appoint as Conveyor",
          "iNote": ""
        }],
        AppointReserved: [{
          "name": "Appoint as Reserved",
          "placeholder": "Enter Appoint as Reserved",
          "iNote": ""
        }],
        Chairman: [{
          "name": "Chairman",
          "placeholder": "Enter Chairman",
          "iNote": ""
        }],
        Internal: [{
          "name": "Internal",
          "placeholder": "Enter Internal",
          "iNote": ""
        }],
        //External: [{
        //    "name": "External",
        //    "placeholder": "Enter External",
        //    "iNote": ""
        //}],
        Conveyor: [{
          "name": "Conveyor",
          "placeholder": "Enter Conveyor",
          "iNote": ""
        }],
        Reserved: [{
          "name": "Reserved",
          "placeholder": "Enter Reserved",
          "iNote": ""
        }],
        AppointmentCount: [{
          "name": "No. Of Appointments",
          "placeholder": "No. Of Appointments",
          "iNote": ""
        }],
        AppointmentFor: [{
          "name": "Appointment For",
          "placeholder": "Appointment For",
          "iNote": ""
        }],
        AppointmentType: [{
          "name": "Appointment Type",
          "placeholder": "Appointment Type",
          "iNote": ""
        }],
        Approval: [{
          "name": "Approval",
          "placeholder": "Approval",
          "iNote": ""
        }],
        ApprovalReject: [{
          "name": "Approval/Reject",
          "placeholder": "Approval/Reject",
          "iNote": ""
        }],
        ApprovalDate: [{
          "name": "Approval Date",
          "placeholder": "Select Approval Date",
          "iNote": ""
        }],
        ApprovalFlag: [{
          "name": "Approval Flag",
          "placeholder": "Enter Approval Flag",
          "iNote": ""
        }],
        ApprovalRemark: [{
          "name": "Approval Remark",
          "placeholder": "Enter Approval Remark",
          "iNote": ""
        }],
        ApprovalStatus: [{
          "name": "Approval Status",
          "placeholder": "Enter Approval Status",
          "iNote": ""
        }],
        ProvisionalApprovalStatus: [{
          "name": "Provisional Approval Status",
          "placeholder": "Enter Provisional Approval Status",
          "iNote": ""
        }],
        CollegeApprovalStatus: [{
          "name": "College Approval Status",
          "placeholder": "Enter Approval Status",
          "iNote": ""
        }],
        UniversityApprovalStatus: [{
          "name": "University Approval Status",
          "placeholder": "Enter Approval Status",
          "iNote": ""
        }],
        ApprovalStudent: [{
          "name": "Approval Student",
          "placeholder": "Approval Student",
          "iNote": ""
        }],
        Approved: [{
          "name": "Approved",
          "placeholder": "Approved",
          "iNote": ""
        }],
        ApprovedDate: [{
          "name": "Approved Date",
          "placeholder": "Select Approved Date",
          "iNote": ""
        }],
        ApprovedRemark: [{
          "name": "Approved Remark",
          "placeholder": "Enter Approved Remark",
          "iNote": ""
        }],
        ApprovedType: [{
          "name": "Approved Type",
          "placeholder": "Enter Approved Type",
          "iNote": ""
        }],
        AreaName: [{
          "name": "Area Name",
          "placeholder": "Enter Area Name",
          "iNote": ""
        }],
        AreaOfLocation: [{
          "name": "Area of Location",
          "placeholder": "Enter Area of Location",
          "iNote": ""
        }],
        AtFirstAttemptOnly: [{
          "name": "At First Attempt Only",
          "placeholder": "Enter At First Attempt Only",
          "iNote": ""
        }],
        ATKT: [{
          "name": "ATKT",
          "placeholder": "Enter ATKT",
          "iNote": ""
        }],
        ATKTApplicable: [{
          "name": "ATKT Applicable",
          "placeholder": "Enter ATKT Applicable",
          "iNote": ""
        }],
        ATKTType: [{
          "name": "ATKT Type",
          "placeholder": "Enter ATKT Type",
          "iNote": ""
        }],
        Attempt: [{
          "name": "Attempt",
          "placeholder": "Enter Attempt",
          "iNote": ""
        }],
        AttemptstoComplete: [{
          "name": "Attempt(s) To Complete",
          "placeholder": "Enter Attempt(s) To Complete",
          "iNote": ""
        }],
        AttendanceCriteria: [{
          "name": "Attendance Criteria",
          "placeholder": "Enter Attendance Criteria",
          "iNote": ""
        }],
        AttendancePercentage: [{
          "name": "Attendance Percentage",
          "placeholder": "Enter Attendance Percentage",
          "iNote": ""
        }],
        AuthorityName: [{
          "name": "Authority Name",
          "placeholder": "Enter Authority Name",
          "iNote": ""
        }],
        SecondAuthorityName: [{
          "name": "Second Authority Name",
          "placeholder": "Enter Second Authority Name",
          "iNote": ""
        }],
        AutonomousStatus: [{
          "name": "Autonomous Status",
          "placeholder": "Enter Autonomous Status",
          "iNote": ""
        }],
        AwardName: [{
          "name": "Award Name",
          "placeholder": "Enter Award Name",
          "iNote": ""
        }],
        AddGrade: [{
          "name": "Add Grade",
          "placeholder": "Add Grade",
          "iNote": ""
        }],

        //Back: [{
        //    "name": "Back",
        //    "placeholder": "Back",
        //    "iNote": ""
        //}],
        Biilngual: [{
          "name": "Bi-ilngual",
          "placeholder": "Bi-ilngual",
          "iNote": ""
        }],
        BiilngualName: [{
          "name": "Bi-ilngual Name",
          "placeholder": "Enter Bi-ilngual Name",
          "iNote": ""
        }],
        BirthDate: [{
          "name": "Birth Date",
          "placeholder": "Select Birth Date",
          "iNote": ""
        }],
        BlockCapacity: [{
          "name": "Building Capacity",
          "placeholder": "Enter Building Capacity",
          "iNote": ""
        }],
        BlockName: [{
          "name": "Building Name",
          "placeholder": "Enter Building Name",
          "iNote": ""
        }],
        BlockNo: [{
          "name": "Building No",
          "placeholder": "Enter Building No",
          "iNote": ""
        }],
        BlockType: [{
          "name": "Building Type",
          "placeholder": "Enter Building Type",
          "iNote": ""
        }],
        BlockLoginUptoInMinute: [{
          "name": "Block Login Upto (Minute)",
          "placeholder": "Block Login Upto (Minute)",
          "iNote": ""
        }],
        BloodGroup: [{
          "name": "Blood Group",
          "placeholder": "Enter Blood Group",
          "iNote": ""
        }],

        BoardType: [{
          "name": "Board Type",
          "placeholder": "Enter Board Type",
          "iNote": ""
        }],
        BOEMember: [{
          "name": "BOE Member",
          "placeholder": "Enter BOE Member",
          "iNote": ""
        }],
        BOS: [{
          "name": "BOS",
          "placeholder": "Enter Board Of Studies",
          "iNote": ""
        }],
        BOSChairman: [{
          "name": "BOS Chairman",
          "placeholder": "Enter Board Of Studies Chairman",
          "iNote": ""
        }],
        BOSCode: [{
          "name": "BOS Code",
          "placeholder": "Enter Board Of Studies Code",
          "iNote": ""
        }],
        BOSMember: [{
          "name": "BOS Member",
          "placeholder": "Enter Board Of Studies Member",
          "iNote": ""
        }],
        Branch: [{
          "name": "Branch",
          "placeholder": "Enter Branch",
          "iNote": ""
        }],
        BranchApplicableFlag: [{
          "name": "Branch Applicable Flag",
          "placeholder": "Enter Branch Applicable Flag",
          "iNote": ""
        }],
        BranchApplicable: [{
          "name": "Branch Applicable ",
          "placeholder": "Enter Branch Applicable",
          "iNote": ""
        }],
        BranchName: [{
          "name": "Branch Name",
          "placeholder": "Enter Branch Name",
          "iNote": ""
        }],
        BranchWiseSeatNoGeneration: [{
          "name": "Branch Wise Seat No. Generation",
          "placeholder": "Enter Branch Wise Seat No. Generation",
          "iNote": ""
        }],
        BranchWisePercentage: [{
          "name": "BranchWise Percentage",
          "placeholder": "Enter BranchWise Percentage",
          "iNote": ""
        }],
        BridgeProgramApplicable: [{
          "name": "Bridge Program Applicable",
          "placeholder": "Enter Bridge Program Applicable",
          "iNote": ""
        }],
        BundleName: [{
          "name": "Bundle Name",
          "placeholder": "Enter Bundle Name",
          "iNote": ""
        }],
        BundleNo: [{
          "name": "Bundle No.",
          "placeholder": "Enter Bundle No.",
          "iNote": ""
        }],
        Calculation: [{
          "name": "Calculation",
          "placeholder": "Enter Calculation",
          "iNote": ""
        }],
        Campus: [{
          "name": "Campus",
          "placeholder": "Campus",
          "iNote": ""
        }],
        Cancel1: "Cancel",
        Cancel: "Close",

        //Cancel1: [{
        //    "name": "Cancel",
        //    "placeholder": "Cancel",
        //    "iNote": ""
        //}],
        CancelDate: [{
          "name": "Cancel Date",
          "placeholder": "Select Cancel Date",
          "iNote": ""
        }],
        CAPApplicable: [{
          "name": "CAP Applicable",
          "placeholder": "Enter CAP Applicable",
          "iNote": ""
        }],
        Capacity: [{
          "name": "Capacity",
          "placeholder": "Enter Capacity",
          "iNote": ""
        }],
        CaseNo: [{
          "name": "Case No.",
          "placeholder": "Enter Case No.",
          "iNote": ""
        }],
        CashType: [{
          "name": "Mode Of Payment",
          "placeholder": "Enter Mode Of Payment",
          "iNote": ""
        }],
        Caste: [{
          "name": "Caste",
          "placeholder": "Enter Caste",
          "iNote": ""
        }],
        CasteMerit: [{
          "name": "Caste Merit",
          "placeholder": "Enter Caste Merit",
          "iNote": ""
        }],
        Category: [{
          "name": "Category",
          "placeholder": "Enter Category",
          "iNote": ""
        }],
        EvaluationMethod: [{
          "name": "Evaluation Method",
          "placeholder": "Select Evaluation Method",
          "iNote": ""
        }],
        CasteCategory: [{
          "name": "Caste Category",
          "placeholder": "Enter Caste Category",
          "iNote": ""
        }],
        CategoryCode: [{
          "name": "Category Code",
          "placeholder": "Enter Category Code",
          "iNote": ""
        }],
        CategoryCredits: [{
          "name": "Category Credits",
          "placeholder": "Enter Category Credits",
          "iNote": ""
        }],
        CategoryFeesAmount: [{
          "name": "Category Fees Amount",
          "placeholder": "Enter Category Fees Amount",
          "iNote": ""
        }],
        CategoryFeesPercentage: [{
          "name": "Category Fees Percentage",
          "placeholder": "Enter Category Fees Percentage",
          "iNote": ""
        }],
        CategoryLevel: [{
          "name": "Category Level",
          "placeholder": "Enter Category Level",
          "iNote": ""
        }],
        CategoryMarksPrintOnLedger: [{
          "name": "Print Category of Marks On Ledger",
          "placeholder": "Enter Print Category of Marks On Ledger",
          "iNote": ""
        }],
        CategoryMarksPrintOnMarksheet: [{
          "name": "Print Category of Marks On Marksheet",
          "placeholder": "Enter Print Category of Marks On Marksheet",
          "iNote": ""
        }],
        CategoryType: [{
          "name": "Category Type",
          "placeholder": "Enter Category Type",
          "iNote": ""
        }],
        Center: [{
          "name": "Center",
          "placeholder": "Enter Center",
          "iNote": ""
        }],
        CenterCity: [{
          "name": "Center City",
          "placeholder": "Enter Center City",
          "iNote": ""
        }],
        CenterCollege: [{
          "name": "Center",
          "placeholder": "Enter Center College",
          "iNote": ""
        }],
        CenterCount: [{
          "name": "Center Count",
          "placeholder": "Enter Center Count",
          "iNote": ""
        }],
        CenterDistrict: [{
          "name": "Center District",
          "placeholder": "Enter Center District",
          "iNote": ""
        }],
        CenterName: [{
          "name": "Center Name",
          "placeholder": "Enter Center Name",
          "iNote": ""
        }],
        CenterOtherThanCollege: [{
          "name": "Center Other Than College",
          "placeholder": "Enter if Center Other Than College",
          "iNote": ""
        }],
        CETCenter: [{
          "name": "CET Center",
          "placeholder": "Enter CET Center",
          "iNote": ""
        }],
        CETCenterImport: [{
          "name": "CET Center Import",
          "placeholder": "Enter CET Center for Import",
          "iNote": ""
        }],
        CETMarksImport: [{
          "name": "CET Marks Import",
          "placeholder": "Enter CET Marks for Import",
          "iNote": ""
        }],
        CETWithMerit: [{
          "name": "CET With Merit",
          "placeholder": "Enter CET With Merit",
          "iNote": ""
        }],
        CGPAApplicable: [{
          "name": "CGPA Applicable",
          "placeholder": "Enter if CGPA Applicable",
          "iNote": ""
        }],
        ChallanNo: [{
          "name": "Challan No.",
          "placeholder": "Enter Challan No.",
          "iNote": ""
        }],
        ChangeLoginNameEmailId: [{
          "name": "Change Login Name/Email Id",
          "placeholder": "Change Login Name/Email Id",
          "iNote": ""
        }],
        ChangePassword: [{
          "name": "Change Password",
          "placeholder": "Change Password",
          "iNote": ""
        }],
        //CheckAll: [{
        //    "name": "Check All",
        //    "placeholder": "Check All",
        //    "iNote": ""
        //}],
        ChooseFile: [{
          "name": "Choose File",
          "placeholder": "Click on to Choose File",
          "iNote": ""
        }],
        City: [{
          "name": "City",
          "placeholder": "Enter City",
          "iNote": ""
        }],
        CityTownVillage: [{
          "name": "City/Town/Village",
          "placeholder": "Enter City/Town/Village",
          "iNote": ""
        }],
        ClassFinalGrade: [{
          "name": "Class/Final Grade",
          "placeholder": "Enter Class/Final Grade",
          "iNote": ""
        }],
        ClassApplicable: [{
          "name": "Class Applicable",
          "placeholder": "Enter Class/Final Grade",
          "iNote": ""
        }],
        ClassCalculationApplicable: [{
          "name": "Class Calculation Applicable",
          "placeholder": "Enter if Class Calculation Applicable",
          "iNote": ""
        }],
        ClassSpecializationApplicable: [{
          "name": "Class Specialization Applicable",
          "placeholder": "Enter if Class Specialization Applicable",
          "iNote": ""
        }],
        Code: [{
          "name": "Code",
          "placeholder": "Enter Code",
          "iNote": ""
        }],
        ProgObjCode: [{
          "name": "Program Objective Code",
          "placeholder": "Enter Program Objective Code",
          "iNote": ""
        }],
        CourseObjCode: [{
          "name": "Course Objective Code",
          "placeholder": "Enter Course Objective Code",
          "iNote": ""
        }],
        CodePrefix: [{
          "name": "Code Prefix",
          "placeholder": "Enter Code Prefix",
          "iNote": ""
        }],
        CodeDecodeApplicable: [{
          "name": "Code-Decode Applicable",
          "placeholder": "Enter if Code-Decode Applicable",
          "iNote": ""
        }],
        CollectedFor: [{
          "name": "Fees Collected For",
          "placeholder": "",
          "iNote": ""
        }],
        College: [{
          "name": "School",
          "placeholder": "Enter School Name",
          "iNote": ""
        }],
        CollegeAddress: [{
          "name": "School Address",
          "placeholder": "Enter School Address",
          "iNote": ""
        }],
        ResidentialAddress: [{
          "name": "Residential Address",
          "placeholder": "Enter Residential Address",
          "iNote": ""
        }],
        CollegeAmount: [{
          "name": "School Amount",
          "placeholder": "Enter School Amount",
          "iNote": ""
        }],
        CollegeAsCenter: [{
          "name": "School As Center",
          "placeholder": "Enter if School is As Center",
          "iNote": ""
        }],
        CollegeCity: [{
          "name": "School City",
          "placeholder": "Enter School City",
          "iNote": ""
        }],
        CollegeCode: [{
          "name": "School Code",
          "placeholder": "Enter School Code",
          "iNote": ""
        }],
        CollegeCount: [{
          "name": "School Count",
          "placeholder": "Enter School Count",
          "iNote": ""
        }],
        CollegeFees: [{
          "name": "School Fees",
          "placeholder": "Enter School Fees",
          "iNote": ""
        }],
        CollegeFor: [{
          "name": "School For",
          "placeholder": "Enter School For",
          "iNote": ""
        }],
        CollegeName: [{
          "name": "School Name",
          "placeholder": "Enter School Name",
          "iNote": ""
        }],
        CollegeQuota: [{
          "name": "School Quota",
          "placeholder": "Enter School Quota",
          "iNote": ""
        }],
        CollegeType: [{
          "name": "School Type",
          "placeholder": "Enter School Type",
          "iNote": ""
        }],
        CollegewiseCourseDetail: [{
          "name": "School wise Program Detail",
          "placeholder": "School wise Program Detail",
          "iNote": ""
        }],
        CollegewiseConvocationCountForyear: [{
          "name": "Collegewise Convocation Count For Year",
          "placeholder": "Collegewise Convocation Count For Year",
          "iNote": ""
        }],
        CollegewiseWithinCenter: [{
          "name": "Collegewise Within Center",
          "placeholder": "Collegewise Within Center",
          "iNote": ""
        }],
        CommonDocuments: [{
          "name": "Common Documents",
          "placeholder": "Upload Common Documents",
          "iNote": ""
        }],
        Compulsory: [{
          "name": "Compulsory",
          "placeholder": "Enter Compulsory Subject(s)",
          "iNote": ""
        }],
        ConfirmAdmission: "ConfirmAdmission",
        //    [{
        //    "name": "CompulConfirm Admissionsory",
        //    "placeholder": "Selct to Confirm Admission",
        //    "iNote": ""
        //}],
        ConfirmPassword: [{
          "name": " Confirm Password ",
          "placeholder": " Enter Confirm Password ",
          "iNote": ""
        }],
        Confirmed: [{
          "name": "Confirmed",
          "placeholder": "Confirmed",
          "iNote": ""
        }],
        ConsiderForATKT: [{
          "name": "Consider For ATKT",
          "placeholder": "Enter if required to Consider For ATKT",
          "iNote": ""
        }],
        ContactDetails: [{
          "name": "Contact Details",
          "placeholder": "Enter Contact Details",
          "iNote": ""
        }],
        ContactNo: [{
          "name": "Contact No.",
          "placeholder": "Enter Contact No.",
          "iNote": ""
        }],
        ConvertToMarks: [{
          "name": "Convert To Marks",
          "placeholder": "Enter if Convert To Marks",
          "iNote": ""
        }],
        ConvocationDetail: [{
          "name": "Convocation Detail",
          "placeholder": "Enter Convocation Detail",
          "iNote": ""
        }],
        ConvocationInstance: [{
          "name": "Convocation Instance",
          "placeholder": "Enter Convocation Instance",
          "iNote": ""
        }],
        ConvocationNo: [{
          "name": "Convocation No.",
          "placeholder": "Enter Convocation No.",
          "iNote": ""
        }],
        ConvocationYear: [{
          "name": "Convocation Year",
          "placeholder": "Enter Convocation Year",
          "iNote": ""
        }],
        CoreFlag: [{
          "name": "Core Flag",
          "placeholder": "Enter Core Flag if Applicable",
          "iNote": ""
        }],
        CorrespondenceAddress: [{
          "name": "Correspondence Address",
          "placeholder": "Enter Correspondence Address",
          "iNote": ""
        }],
        CounterNo: [{
          "name": "Counter No.",
          "placeholder": "Enter Counter No.",
          "iNote": ""
        }],
        Country: [{
          "name": "Country",
          "placeholder": "Enter Country",
          "iNote": ""
        }],
        CountryCode: [{
          "name": "Country Code",
          "placeholder": "Enter Country Code",
          "iNote": ""
        }],
        Course: [{
          "name": "Course",
          "placeholder": "Enter Course",
          "iNote": ""
        }],
        CourseAndRegistrationFlag: [{
          "name": "Course And Registration Flag",
          "placeholder": "Enter Course And Registration Flag if Applicable",
          "iNote": ""
        }],
        CourseCode: [{
          "name": "Course Code",
          "placeholder": "Enter Course Code",
          "iNote": ""
        }],
        SubjectCode: [{
          //"name": "Subject Code",
          "name": "Course Code",
          "placeholder": "Enter Course Code",
          "iNote": ""
        }],
        CourseDetailOfStudent: [{
          "name": "Course Detail Of Student",
          "placeholder": "Enter Course Detail Of Student",
          "iNote": ""
        }],
        CourseDetails: [{
          "name": "Course Details",
          "placeholder": "Enter Course Details",
          "iNote": ""
        }],
        CourseExemptionApplicable: [{
          "name": "Course Exemption Applicable",
          "placeholder": "Enter Course Exemption Applicable if Applicable",
          "iNote": ""
        }],
        CourseGroup: [{
          "name": "Course Group",
          "placeholder": "Enter Course Group",
          "iNote": ""
        }],
        CourseGroupName: [{
          "name": "Course Group Name",
          "placeholder": "Enter Course Group Name",
          "iNote": ""
        }],
        CourseLevel: [{
          "name": "Course Level",
          "placeholder": "Enter Course Level",
          "iNote": ""
        }],
        CourseList: [{
          "name": "Course List",
          "placeholder": "Enter Course List",
          "iNote": ""
        }],
        CourseMarksPrintOnLedger: [{
          "name": "Print Course Marks On Ledger",
          "placeholder": "Enter Print Course Marks On Ledger if Applicable",
          "iNote": ""
        }],
        CourseMarksPrintOnMarksheet: [{
          "name": "Subject Marks Print On Marksheet",
          "placeholder": "Enter Subject Marks Print On Marksheet",
          "iNote": ""
        }],
        PrintCourseMarksOnMarksheet: [{
          "name": "Print Course Marks  On Marksheet",
          "placeholder": "Enter Print Course Marks  On Marksheet if Applicable",
          "iNote": ""
        }],
        CourseMarksRequirement: [{
          "name": "Subject Marks Requirement",
          "placeholder": "Enter Course Marks Requirement",
          "iNote": ""
        }],
        CourseMaxMarks: [{
          "name": "Course Max. Marks",
          "placeholder": "Enter Course Maximum Marks",
          "iNote": ""
        }],
        //Commeneted as per Discussion for repeat that code 17 Oct 2023
        //CourseName: [{
        //    "name": "Course Name",
        //    "placeholder": "Enter Course Name",
        //    "iNote": ""
        //}],
        CourseType: [{
          "name": "Course Type",
          "placeholder": "Enter Course Type",
          "iNote": ""
        }],
        Coursewise: [{
          "name": "Coursewise",
          "placeholder": "Coursewise",
          "iNote": ""
        }],
        Criteria: [{
          "name": "Criteria",
          "placeholder": "Enter Criteria",
          "iNote": ""
        }],
        CurrentInstanceApplicable: [{
          "name": "Current Instance Applicable",
          "placeholder": "Select Current Instance Applicable",
          "iNote": ""
        }],
        CurrentInstance: [{
          "name": "Current Instance ",
          "placeholder": "Select Current Instance",
          "iNote": ""
        }],
        DataEntryFormToOpen: [{
          "name": "Data Entry Form To Open",
          "placeholder": "Enter Data Entry Form To Open",
          "iNote": ""
        }],
        Date: [{
          "name": "Date",
          "placeholder": "Select Date",
          "iNote": ""
        }],
        DateofDeclarationResult: [{
          "name": "Date of Declaration Result",
          "placeholder": "Select DateofDeclarationResult",
          "iNote": ""
        }],
        DeputyRegistrar: [{
          "name": "Deputy Registrar",
          "placeholder": "Select Deputy Registrar",
          "iNote": ""
        }],
        TranscriptType: [{
          "name": "Transcript Type",
          "placeholder": "Select Transcript Type",
          "iNote": ""
        }],
        DateApplication: [{
          "name": "Application Date ",
          "placeholder": "Select Application Date ",
          "iNote": ""
        }],
        DateofBirth: [{
          "name": "Date of Birth",
          "placeholder": "Select Date of Birth",
          "iNote": ""
        }],
        DD: [{
          "name": "DD",
          "placeholder": "Enter Demand Draft Details",
          "iNote": ""
        }],
        Dean: [{
          "name": "Dean",
          "placeholder": "Enter Dean Details",
          "iNote": ""
        }],
        Debar: [{
          "name": "Debar",
          "placeholder": "Enter Debar Details",
          "iNote": ""
        }],
        DebarDescription: [{
          "name": "Debar Descriptionar",
          "placeholder": "Enter Debar Description",
          "iNote": ""
        }],
        DebarReason: [{
          "name": "Debar Reason",
          "placeholder": "Enter Debar Reason",
          "iNote": ""
        }],
        DebarUpToMonth: [{
          "name": "Debar Up To Month",
          "placeholder": "Enter Debar Up To Month",
          "iNote": ""
        }],
        DebarUpToYear: [{
          "name": "Debar Up To Year",
          "placeholder": "Enter Debar Up To Year",
          "iNote": ""
        }],
        DefineSyllabusGroupLevel1: [{
          "name": "Define Syllabus Group Level 1",
          "placeholder": "Enter Syllabus Group Level 1",
          "iNote": ""
        }],
        DefineSyllabusGroupLevel2: [{
          "name": "Define Syllabus Group Level 2",
          "placeholder": "Enter Syllabus Group Level 2",
          "iNote": ""
        }],
        DefineSyllabusGroupLevel3: [{
          "name": "Define Syllabus Group Level 3",
          "placeholder": "Enter Syllabus Group Level 3",
          "iNote": ""
        }],
        Degree: [{
          "name": "Degree",
          "placeholder": "Enter Degree",
          "iNote": ""
        }],
        DegreeApplicable: [{
          "name": "Degree Applicable",
          "placeholder": "Enter if Degree Applicable",
          "iNote": ""
        }],
        DegreeCode: [{
          "name": "Degree Code",
          "placeholder": "Enter Degree Code",
          "iNote": ""
        }],
        DegreeName: [{
          "name": "Name on Degree ",
          "placeholder": "Enter Name on Degree",
          "iNote": ""
        }],
        DegreeType: [{
          "name": "Degree Type",
          "placeholder": "Enter Degree Type",
          "iNote": ""
        }],
        DegreeWeightage: [{
          "name": "Degree Weightage",
          "placeholder": "Enter Degree Weightage",
          "iNote": ""
        }],
        DegreeAwardedForThisProgram: [{
          "name": "Degree Awarded For This Program",
          "placeholder": "Enter Degree Awarded For This Program",
          "iNote": ""
        }],
        Delete: "Delete",

        DeleteGroup: "Delete Syllabus Group",

        Close: "Close",
        Current: "Current",
        Open: "Open",
        //Delete: [{
        //    "name": "Delete",
        //    "placeholder": "Delete",
        //    "iNote": ""
        //}],
        Description: [{
          "name": "Description",
          "placeholder": "Enter Description",
          "iNote": ""
        }],
        Designation: [{
          "name": "Designation",
          "placeholder": "Enter Designation",
          "iNote": ""
        }],
        DetainedCategory: [{
          "name": "Detained Category",
          "placeholder": "Enter Detained Category",
          "iNote": ""
        }],
        Direct: [{
          "name": "Direct",
          "placeholder": "Direct",
          "iNote": ""
        }],
        Indirect: [{
          "name": "Indirect",
          "placeholder": "Indirect",
          "iNote": ""
        }],
        IndustryExperience: [{
          "name": "Industry Experience",
          "placeholder": "Industry Experience",
          "iNote": ""
        }],
        DirectWithAllotment: [{
          "name": "Direct With Allotment",
          "placeholder": "Direct With Allotment",
          "iNote": ""
        }],
        Distance: [{
          "name": "Distance",
          "placeholder": "Distance",
          "iNote": ""
        }],
        Regular: [{
          "name": "Regular",
          "placeholder": "Regular",
          "iNote": ""
        }],
        DistanceEducation: [{
          "name": "Distance Education",
          "placeholder": "Enter Distance Education",
          "iNote": ""
        }],
        DistanceMode: [{
          "name": "Distance Mode",
          "placeholder": "Enter Distance Mode",
          "iNote": ""
        }],
        DistancePassMarks: [{
          "name": "Distance Pass Marks",
          "placeholder": "Enter Distance Pass Marks",
          "iNote": ""
        }],
        DistancePassingPer: [{
          "name": "Distance Passing %",
          "placeholder": "Enter Distance Passing Percentage",
          "iNote": ""
        }],
        DistanceToRegular: [{
          "name": "Distance To Regular",
          "placeholder": "Enter Distance To Regular",
          "iNote": ""
        }],
        District: [{
          "name": "District",
          "placeholder": "Enter District",
          "iNote": ""
        }],
        DistrictwiseAdmissionCountforAcademicYear: [{
          "name": "District wise Admission Count for Academic Year",
          "placeholder": "Enter District wise Admission Count for Academic Year",
          "iNote": ""
        }],
        DistrictwiseAdmissionFeesforAcademicYear: [{
          "name": "District wise Admission Fees for Academic Year",
          "placeholder": "Enter District wise Admission Fees for Academic Year",
          "iNote": ""
        }],
        DistrictWiseExamFormCountForExamInstance: [{
          "name": "District Wise Exam Form Count For Exam Instance",
          "placeholder": "Enter District Wise Exam Form Count For Exam Instance",
          "iNote": ""
        }],
        DistrictWiseExamFormFeesForExamInstance: [{
          "name": "District Wise Exam Form Fees For Exam Instance",
          "placeholder": "Enter District Wise Exam Form Fees For Exam Instance",
          "iNote": ""
        }],
        DistrictwiseResultcountforAcademicYear: [{
          "name": "Districtwise Result count for Academic Year",
          "placeholder": "Enter Districtwise Result count for Academic Year",
          "iNote": ""
        }],
        DistrictWiseResultQueryCountForExamInstance: [{
          "name": "District Wise Resul Query Count For Exam Instance",
          "placeholder": "Enter District Wise Result Query Count For Exam Instance",
          "iNote": ""
        }],
        Document: [{
          "name": "Document",
          "placeholder": "Enter Document Name",
          "iNote": ""
        }],
        EducationalDetails: [{
          "name": "Educational Details",
          "placeholder": "Enter Educational Details",
          "iNote": ""
        }],
        EducationalStream: [{
          "name": "Educational Stream",
          "placeholder": "Enter Educational Stream",
          "iNote": ""
        }],
        EducationalStreamGroup: [{
          "name": "Educational Stream Group",
          "placeholder": "Enter Educational Stream Group",
          "iNote": ""
        }],
        EligibilityFees: [{
          "name": "Eligibility Fees",
          "placeholder": "Enter Eligibility Fees",
          "iNote": ""
        }],
        EligibilityFlag: [{
          "name": "Eligibility Flag",
          "placeholder": "Enter Eligibility Flag",
          "iNote": ""
        }],
        EligibilityInResultMarking: [{
          "name": "Eligibility In Result Marking",
          "placeholder": "Enter Eligibility In Result Marking",
          "iNote": ""
        }],
        EligibilityNo: [{
          "name": "Eligibility No.",
          "placeholder": "Enter Eligibility No.",
          "iNote": ""
        }],
        Eligible: [{
          "name": "Eligible",
          "placeholder": "Enter Eligiblity",
          "iNote": ""
        }],
        EligibleStatus: [{
          "name": "Eligible Status",
          "placeholder": "Enter Eligible Status",
          "iNote": ""
        }],
        EmailId: [{
          "name": "Email Id",
          "placeholder": "Enter Email Id",
          "iNote": ""
        }],
        ABCID: [{
          "name": "ABC ID",
          "placeholder": "Enter ABC ID",
          "iNote": ""
        }],
        EmailSubject: [{
          "name": "Email Subject",
          "placeholder": "Enter Email Subject",
          "iNote": ""
        }],
        EndDate: [{
          "name": "End Date",
          "placeholder": "Select End Date",
          "iNote": ""
        }],
        EndTime: [{
          "name": "End Time",
          "placeholder": "Select End Time",
          "iNote": ""
        }],
        RecurringTime: [{
          "name": "Recurring Time",
          "placeholder": "Select Recurring Time",
          "iNote": ""
        }],
        Enrolment: [{
          "name": "Enrolment",
          "placeholder": "Enter Enrolment Details",
          "iNote": ""
        }],
        EnrolmentApplicable: [{
          "name": "Enrolment Applicable",
          "placeholder": "Enter if Enrolment Applicable",
          "iNote": ""
        }],
        EnterPRNNo: [{
          "name": "Enter REG No.",
          "placeholder": "Enter REG No.",
          "iNote": ""
        }],
        EnterPRNNO: [{
          "name": "Enter Reg. No",
          "placeholder": "Enter Reg. No",
          "iNote": ""
        }],

        EntranceExamWeightage: [{
          "name": "Entrance Exam Weightage",
          "placeholder": "Enter Entrance Exam Weightage",
          "iNote": ""
        }],
        Entry: [{
          "name": "Entry",
          "placeholder": "Enter Entry",
          "iNote": ""
        }],
        Exam: [{
          "name": "Exam",
          "placeholder": "Enter Exam",
          "iNote": ""
        }],
        ExamCapacity: [{
          "name": "Exam Capacity",
          "placeholder": "Enter Exam Capacity",
          "iNote": ""
        }],
        ExamCategory: [{
          "name": "Exam Category",
          "placeholder": "Enter Exam Category",
          "iNote": ""
        }],
        ExamDate: [{
          "name": "Exam Date",
          "placeholder": "Select Exam Date",
          "iNote": ""
        }],
        ExamTime: [{
          "name": "Exam Time",
          "placeholder": "Select Exam Time",
          "iNote": ""
        }],
        ExamDetails: [{
          "name": "Exam Details",
          "placeholder": "Enter Exam Details",
          "iNote": ""
        }],
        ExamEndTime: [{
          "name": "Exam End Time",
          "placeholder": "Select Exam End Time",
          "iNote": ""
        }],
        ExamFormDetails: [{
          "name": "Exam Form Details",
          "placeholder": "Enter Exam Form Details",
          "iNote": ""
        }],
        ExamFormReason: [{
          "name": "Exam Form Reason",
          "placeholder": "Enter Exam Form Reason",
          "iNote": ""
        }],
        ExamGroup: [{
          "name": "Exam Group",
          "placeholder": "Enter Exam Group",
          "iNote": ""
        }],
        ExamInstance: [{
          "name": "Exam Instance",
          "placeholder": "Enter Exam Instance",
          "iNote": ""
        }],
        ExamInstanceYear: [{
          "name": "Exam Instance Year",
          "placeholder": "Enter Exam Instance Year",
          "iNote": ""
        }],
        ExamSession: [{
          "name": "Exam Session",
          "placeholder": "Enter Exam Session",
          "iNote": ""
        }],
        ExamStartTime: [{
          "name": "Exam Start Time",
          "placeholder": "Select Exam Start Time",
          "iNote": ""
        }],
        Examiner: [{
          "name": "Faculty",
          "placeholder": "Enter Faculty",
          "iNote": ""
        }],
        ExaminerID: [{
          "name": "Examiner ID",
          "placeholder": "Enter Examiner ID",
          "iNote": ""
        }],
        ExaminerAppointmentID: [{
          "name": "Examiner Appointment ID",
          "placeholder": "Enter Examiner Appointment ID",
          "iNote": ""
        }],
        ExaminerName: [{
          "name": "Faculty Name",
          "placeholder": "Enter Faculty Name",
          "iNote": ""
        }],
        ExaminerName1: [{
          "name": "Examiner Name",
          "placeholder": "Enter Faculty Name",
          "iNote": ""
        }],
        ExaminerType: [{
          "name": "Faculty Type",
          "placeholder": "Enter Faculty Type",
          "iNote": ""
        }],
        ExemptionForCategory: [{
          "name": "Exemption For Category",
          "placeholder": "Enter Exemption For Category",
          "iNote": ""
        }],
        ExemptionMarks: [{
          "name": "Exemption Marks",
          "placeholder": "Enter Exemption Marks",
          "iNote": ""
        }],
        Exit: "Exit",
        //Exit: [{
        //    "name": "Exit",
        //    "placeholder": "Exit",
        //    "iNote": ""
        //}],
        ExiExpelReasonCodet: [{
          "name": "Expel Reason Code",
          "placeholder": "Enter Expel Reason Code",
          "iNote": ""
        }],
        Experience: [{
          "name": "Experience",
          "placeholder": "Enter Experience",
          "iNote": ""
        }],
        ExperienceFrom: [{
          "name": "Experience From",
          "placeholder": "Enter Experience From",
          "iNote": ""
        }],
        ExperienceTo: [{
          "name": "Experience To",
          "placeholder": "Enter Experience To",
          "iNote": ""
        }],

        //    [{
        //    "name": "Export",
        //    "placeholder": "Enter Export",
        //    "iNote": ""
        //}],
        ExporttoExcel: "Export to Excel",
        //    [{
        //    "name": "Export to Excel",
        //    "placeholder": "Export to Excel",
        //    "iNote": ""
        //}],
        External: [{
          "name": "External",
          "placeholder": "External",
          "iNote": ""
        }],
        ExternalPassMarks: [{
          "name": "External Pass Marks",
          "placeholder": "Enter External Pass Marks",
          "iNote": ""
        }],
        ExternalStudents: [{
          "name": "External Students",
          "placeholder": "Enter External Students",
          "iNote": ""
        }],
        Faculty: [{
          "name": "Faculty",
          "placeholder": "Enter Faculty",
          "iNote": ""
        }],
        FacultyNameByLanguage: [{
          "name": "Faculty Name By Language",
          "placeholder": "Enter Faculty Name By Language",
          "iNote": ""
        }],
        FacultySequenceNo: [{
          "name": "Faculty Sequence No.",
          "placeholder": "Enter Faculty Sequence No.",
          "iNote": ""
        }],
        FailStudentAppearForNextSemPart: [{
          "name": "Fail Student Appear For Next Sem/Part",
          "placeholder": "Enter Fail Student Appear For Next Sem/Part",
          "iNote": ""
        }],
        FatherHusbandName: [{
          "name": "Father/Husband Name",
          "placeholder": "Enter Father/Husband Name",
          "iNote": ""
        }],
        FatherFirstName: [{
          "name": "Father First Name",
          "placeholder": "Enter Father First Name",
          "iNote": ""
        }],
        FatherLastName: [{
          "name": "Father Last Name",
          "placeholder": "Enter Father Last Name",
          "iNote": ""
        }],
        FatherMiddleName: [{
          "name": "Father Middle Name",
          "placeholder": "Enter Father Middle Name",
          "iNote": ""
        }],
        FatherName: [{
          "name": "Father Name",
          "placeholder": "Enter Father Name",
          "iNote": ""
        }],
        FaultyName: [{
          "name": "Faulty Name",
          "placeholder": "Enter Faulty Name",
          "iNote": ""
        }],
        Fax: [{
          "name": "Fax",
          "placeholder": "Enter Fax",
          "iNote": ""
        }],
        Fees: [{
          "name": "Fees",
          "placeholder": "Enter Fees",
          "iNote": ""
        }],
        FeesAmount: [{
          "name": "Fees Amount",
          "placeholder": "Enter Fees Amount",
          "iNote": ""
        }],
        FeesApplied: [{
          "name": "Fees Applied For",
          "placeholder": "",
          "iNote": ""
        }],
        FeesCollectedFor: [{
          "name": "Fees Collected For",
          "placeholder": "Enter Fees Collected For",
          "iNote": ""
        }],
        FeesCompulsoryOptional: [{
          "name": "Fees Compulsory/Optional",
          "placeholder": "Enter Fees Compulsory/Optional",
          "iNote": ""
        }],
        FeesDetails: [{
          "name": "Fees Details",
          "placeholder": "Enter Fees Details",
          "iNote": ""
        }],
        FeesFor: [{
          "name": "Fees For",
          "placeholder": "Enter Fees For",
          "iNote": ""
        }],
        FeesPaidStudentsOnly: [{
          "name": "Fees Paid Students Only",
          "placeholder": "Enter Fees Paid Students Only",
          "iNote": ""
        }],
        FeesType: [{
          "name": "Fees Type",
          "placeholder": "Enter Fees Type",
          "iNote": ""
        }],
        FemaleCount: [{
          "name": "Female Count",
          "placeholder": "Enter Female Count",
          "iNote": ""
        }],
        FemaleMerit: [{
          "name": "Female Merit",
          "placeholder": "Enter Female Merit",
          "iNote": ""
        }],
        Find: "Find",
        ViewStudentList: "View Student List",
        FinalSubmitButton: "Final Submit",
        //Find: [{
        //    "name": "Find",
        //    "placeholder": "Find",
        //    "iNote": ""
        //}],
        FirstName: [{
          "name": "First Name",
          "placeholder": "Enter First Name",
          "iNote": ""
        }],
        ForAllCourses: [{
          "name": "For All Courses",
          "placeholder": "Enter For All Courses",
          "iNote": ""
        }],
        ForAllStudent: [{
          "name": "For All Student",
          "placeholder": "Enter For All Student",
          "iNote": ""
        }],
        ForOnlyPhysicalDisability: [{
          "name": "Only For  Physical Disability",
          "placeholder": "Enter Only For  Physical Disability",
          "iNote": ""
        }],
        ForUniversity: [{
          "name": "For University",
          "placeholder": "Enter For University",
          "iNote": ""
        }],
        ForgotChangePassword: [{
          "name": "Forgot/Change Password",
          "placeholder": "Forgot/Change Password",
          "iNote": ""
        }],
        ForgotUsernamePassword: [{
          "name": "Forgot Username/Password",
          "placeholder": "Forgot Username/Password",
          "iNote": ""
        }],
        FormNo: [{
          "name": "Form No.",
          "placeholder": "Form No.",
          "iNote": ""
        }],
        FreshRepeater: [{
          "name": "Fresh/Repeater",
          "placeholder": "Enter Fresh/Repeater.",
          "iNote": ""
        }],
        From: [{
          "name": "From",
          "placeholder": "From",
          "iNote": ""
        }],
        FromCategory: [{
          "name": "From Category",
          "placeholder": "Enter From Category",
          "iNote": ""
        }],
        FromConvocationNo: [{
          "name": "From Convocation No.",
          "placeholder": "Enter From Convocation No.",
          "iNote": ""
        }],
        FromDate: [{
          "name": "From Date",
          "placeholder": "Select From Date",
          "iNote": ""
        }],
        EnquiryDate: [{
          "name": "Enquiry Date",
          "placeholder": "Select EnquiryDate",
          "iNote": ""
        }],
        FromPaper: [{
          "name": "From Paper",
          "placeholder": "Enter From Paper",
          "iNote": ""
        }],
        FromSeatNo: [{
          "name": "From Seat No.",
          "placeholder": "Enter From Seat No.",
          "iNote": ""
        }],
        FromSemPart: [{
          "name": "From Sem/Part",
          "placeholder": "Enter From Sem/Part",
          "iNote": ""
        }],
        Gender: [{
          "name": "Gender",
          "placeholder": "Enter Gender",
          "iNote": ""
        }],
        GeneralMerit: [{
          "name": "General Merit",
          "placeholder": "Enter General Merit",
          "iNote": ""
        }],
        General: [{
          "name": "General",
          "placeholder": "Enter General",
          "iNote": ""
        }],
        Generate: "Generate",
        Generated: [{
          "name": "Generated",
          "placeholder": "Enter Generated",
          "iNote": ""
        }],
        Credited: [{
          "name": "Credited",
          "placeholder": "Enter Credited",
          "iNote": ""
        }],
        NotGenerated: [{
          "name": "Not Generated",
          "placeholder": "Enter Not Generated",
          "iNote": ""
        }],
        NotCredited: [{
          "name": "Not Credited",
          "placeholder": "Enter Not Credited",
          "iNote": ""
        }],
        //    [{
        //    "name": "Generate",
        //    "placeholder": "Generate",
        //    "iNote": ""
        //}],
        GenerateMeritList: "Generate Merit List",
        //    [{
        //    "name": "Generate Merit List",
        //    "placeholder": "Generate Merit List",
        //    "iNote": ""
        //}],
        GenerateOTP: [{
          "name": "Generate OTP",
          "placeholder": "Generate OTP",
          "iNote": ""
        }],
        MobileOTP: [{
          "name": "OTP",
          "placeholder": "Enter OTP",
          "iNote": ""
        }],
        GenerationType: [{
          "name": "Generation Type",
          "placeholder": "Enter Generation Type",
          "iNote": ""
        }],
        GPAApplicable: [{
          //"name": "GPA Applicable",
          "name": "SGPA Applicable",
          "placeholder": "Enter if GPA Applicable",
          "iNote": ""
        }],
        GracingApplicable: [{
          "name": "Gracing Applicable",
          "placeholder": "Enter if Gracing Applicable",
          "iNote": ""
        }],
        Grade: [{
          "name": "Grade",
          "placeholder": "Enter Grade",
          "iNote": ""
        }],
        FGrade: [{
          "name": "Faculty Grade",
          "placeholder": "Enter Faculty Grade",
          "iNote": ""
        }],
        GMGrade: [{
          "name": "Moderated Grade",
          "placeholder": "Enter Moderated Grade",
          "iNote": ""
        }],
        GradeApplicable: [{
          "name": "Grade Applicable",
          "placeholder": "Enter Grade Applicable",
          "iNote": ""
        }],
        GradeClass: [{
          "name": "Grade/Class",
          "placeholder": "Enter Grade/Class",
          "iNote": ""
        }],
        GradeCode: [{
          "name": "Grade Code",
          "placeholder": "Enter Grade Code",
          "iNote": ""
        }],
        GradeMaxMarks: [{
          "name": "Grade Max Marks",
          "placeholder": "Enter Grade Max Marks",
          "iNote": ""
        }],
        GradeMaxPoint: [{
          "name": "Grade Max Point",
          "placeholder": "Enter Grade Max Point",
          "iNote": ""
        }],
        GradeMinMarks: [{
          "name": "Grade Min Marks",
          "placeholder": "Enter Grade Min Marks",
          "iNote": ""
        }],
        GradeMinPoint: [{
          "name": "Grade Min Point",
          "placeholder": "Enter Grade Min Point",
          "iNote": ""
        }],
        GradePoints: [{
          "name": "Grade Points",
          "placeholder": "Enter Grade Points",
          "iNote": ""
        }],
        Granted: [{
          "name": "Grantable",
          "placeholder": "Enter Grantable",
          "iNote": ""
        }],
        InwardType: [{
          "name": "Inward Type",
          "placeholder": "Enter Inward Type",
          "iNote": ""
        }],
        GRCType: [{
          "name": "GRC Type",
          "placeholder": "Enter GRC Type",
          "iNote": ""
        }],
        GridFormToOpen: [{
          "name": "Grid Form To Open",
          "placeholder": "Enter Grid Form To Open",
          "iNote": ""
        }],
        Group: [{
          "name": "Group",
          "placeholder": "Enter Group",
          "iNote": ""
        }],
        GroupClassApplicable: [{
          "name": "Group Class Applicable",
          "placeholder": "Enter Group Class Applicable",
          "iNote": ""
        }],
        GroupLevel2: [{
          "name": "Group Level 2",
          "placeholder": "Enter Group Level 2",
          "iNote": ""
        }],
        GroupLevel3: [{
          "name": "Group Level 3",
          "placeholder": "Enter Group Level 3",
          "iNote": ""
        }],
        GroupMaxMarks: [{
          "name": "Group Max Marks",
          "placeholder": "Enter Group Max Marks",
          "iNote": ""
        }],
        GroupName: [{
          "name": "Group Name",
          "placeholder": "Enter Group Name",
          "iNote": ""
        }],
        GroupNumber: [{
          "name": "Group Number",
          "placeholder": "Enter Group Number",
          "iNote": ""
        }],
        GrouporCourseApplicable: [{
          "name": "Group or Course Applicable",
          "placeholder": "Enter Group or Course Applicable",
          "iNote": ""
        }],
        GroupPassMarks: [{
          "name": "Group Pass Marks",
          "placeholder": "Enter Group Pass Marks",
          "iNote": ""
        }],
        GroupResultApplicable: [{
          "name": "Group Result Applicable",
          "placeholder": "Enter Group Result Applicable",
          "iNote": ""
        }],
        Grouping: [{
          "name": "Grouping",
          "placeholder": "Enter Grouping",
          "iNote": ""
        }],
        GuardianOccupation: [{
          "name": "Guardian Occupation",
          "placeholder": "Enter Guardian Occupation",
          "iNote": ""
        }],
        GuardianOccupationName: [{
          "name": "Guardian Occupation Name",
          "placeholder": "Enter Guardian Occupation Name",
          "iNote": ""
        }],
        GuardianPhoneMobileNo: [{
          "name": "Guardian Phone/Mobile No.",
          "placeholder": "Enter Guardian Phone/Mobile No.",
          "iNote": ""
        }],
        HallTicketDesignation: [{
          "name": "Hall Ticket Designation",
          "placeholder": "Enter Hall Ticket Designation",
          "iNote": ""
        }],
        HSCCourseName: [{
          "name": "HSC Course Name",
          "placeholder": "Enter HSC Course Name",
          "iNote": ""
        }],
        IamPayingOnline: [{
          "name": "I am Paying Online",
          "placeholder": "Enter if Paying Online",
          "iNote": ""
        }],
        IClass: [{
          "name": "I Class",
          "placeholder": "Enter Ist Class",
          "iNote": ""
        }],
        IClSDistrict: [{
          "name": "IClSDistrict",
          "placeholder": "Enter IClSDistrict",
          "iNote": ""
        }],
        IfMinorityPleaseSelect: [{
          "name": "If Minority? Please Select",
          "placeholder": "Select If Minority",
          "iNote": ""
        }],
        IIClass: [{
          "name": "II Class",
          "placeholder": "Enter IInd Class",
          "iNote": ""
        }],
        Import: "Import",
        //    [{
        //    "name": "Import",
        //    "placeholder": "Enter to Import",
        //    "iNote": ""
        //}],
        ImportFor: [{
          "name": "Import For",
          "placeholder": "Enter Import For",
          "iNote": ""
        }],
        Improvement: [{
          "name": "Improvement",
          "placeholder": "Enter Improvement",
          "iNote": ""
        }],
        ImprovementApplicable: [{
          "name": "Improvement Applicable",
          "placeholder": "Enter if Improvement Applicable",
          "iNote": ""
        }],
        ImprovementOnly: [{
          "name": "Improvement Only",
          "placeholder": "Enter if Improvement Only",
          "iNote": ""
        }],
        InPersonByPost: [{
          "name": "In Person/By Post",
          "placeholder": "Enter if In Person or By Post",
          "iNote": ""
        }],
        InWords: [{
          "name": "In Words",
          "placeholder": "In Words",
          "iNote": ""
        }],
        IncludeForClassCGPACalculation: [{
          "name": "Include For Class/CGPA Calculation",
          "placeholder": "Enter if Include For Class/CGPA Calculation",
          "iNote": ""
        }],
        IncludeHandDelivery: [{
          "name": "Include Hand Delivery",
          "placeholder": "Enter if Include Hand Delivery",
          "iNote": ""
        }],
        IncludeInClass: [{
          "name": "Include In Class",
          "placeholder": "Enter if Include In Class",
          "iNote": ""
        }],
        IncludeInSpecializationMeritList: [{
          "name": "Include In Specialization Merit List",
          "placeholder": "Enter if Include In Specialization Merit List",
          "iNote": ""
        }],
        IncludingEnvironmentalStudies: [{
          "name": "Including Environmental Studies",
          "placeholder": "Enter if Including Environmental Studies",
          "iNote": ""
        }],

        OnlyEnvironmentalStudies: [{
          "name": "Only Environmental Studies",
          "placeholder": "Enter if Only Environmental Studies Applicable",
          "iNote": ""
        }],

        IndicatesRequiredfields: [{
          "name": "Indicate Required Fields",
          "placeholder": "Indicate Required Fields",
          "iNote": ""
        }],
        InputPreviousTotalMarks: [{
          "name": "Input Previous Total Marks",
          "placeholder": "Enter Previous Total Marks",
          "iNote": ""
        }],
        InstanceFlag: [{
          "name": "Instance Flag",
          "placeholder": "Enter Instance Flag",
          "iNote": ""
        }],
        InstituteStatus: [{
          "name": "Institute Status",
          "placeholder": "Enter Institute Status",
          "iNote": ""
        }],
        IntakeCapacity: [{
          "name": "Intake Capacity",
          "placeholder": "Enter Intake Capacity",
          "iNote": ""
        }],
        IntegratedUniversityManagementSystem: [{
          "name": "University Admissions And Examinations Management System",
          "placeholder": "University Admissions And Examinations Management System",
          "iNote": ""
        }],
        IsApproved: [{
          "name": "Is Approved?",
          "placeholder": "Enter if Approved",
          "iNote": ""
        }],
        IsCompulsory: [{
          "name": "Is Compulsory?",
          "placeholder": "Enter if Compulsory",
          "iNote": ""
        }],
        NEPGroupApplicable: [{
          "name": "NEP Group Applicable",
          "placeholder": "Enter if NEP Group Applicable",
          "iNote": ""
        }],
        IsDefault: [{
          "name": "Is Default?",
          "placeholder": "Enter if Default",
          "iNote": ""
        }],
        IsPunished: [{
          "name": "Is Punished?",
          "placeholder": "Enter if Punished",
          "iNote": ""
        }],
        Item: [{
          "name": "Item",
          "placeholder": "Enter Item",
          "iNote": ""
        }],
        ItemsName: [{
          "name": "Items Name",
          "placeholder": "Enter Items Name",
          "iNote": ""
        }],
        LastName: [{
          "name": "Last Name",
          "placeholder": "Enter Last Name",
          "iNote": ""
        }],
        LateAmount: [{
          "name": "Late Amount",
          "placeholder": "Enter Late Amount",
          "iNote": ""
        }],
        LateDate: [{
          "name": "Late Date",
          "placeholder": "Select Late Date",
          "iNote": ""
        }],
        LateFees: [{
          "name": "Late Fees",
          "placeholder": "Enter Late Fees",
          "iNote": ""
        }],
        CoursewiseFees: [{
          "name": "Repeater Course Fees",
          "placeholder": "Enter Repeater Course Fees",
          "iNote": ""
        }],
        LateFeesAmount: [{
          "name": "Late Fees Amount",
          "placeholder": "Enter Late Fees Amount",
          "iNote": ""
        }],
        LateFeesDate: [{
          "name": "Late Fees Date",
          "placeholder": "Select Late Fees Date",
          "iNote": ""
        }],
        LedgerPrinting: [{
          "name": "Ledger Printing",
          "placeholder": "Ledger Printing",
          "iNote": ""
        }],
        Location: [{
          "name": "Location",
          "placeholder": "Enter Location",
          "iNote": ""
        }],
        LocationName: [{
          "name": "Location Name",
          "placeholder": "Enter Location Name",
          "iNote": ""
        }],
        LoggedInOn: [{
          "name": "Logged In On",
          "placeholder": "Logged In On",
          "iNote": ""
        }],
        Login: [{
          "name": "Login",
          "placeholder": "Logged In On",
          "iNote": ""
        }],

        LoginText: [{
          "name": "College Login",
          "placeholder": "College Login",
          "iNote": ""
        }],
        LoginTryCount: [{
          "name": "Login Try Count",
          "placeholder": "Enter Login Try Count",
          "iNote": ""
        }],
        MCMember: [{
          "name": "M.C. Member",
          "placeholder": "Enter Management Committee Member",
          "iNote": ""
        }],
        MailId: [{
          "name": "Mail Id",
          "placeholder": "Enter Mail Id",
          "iNote": ""
        }],
        MainGroup: [{
          "name": "Main Group",
          "placeholder": "Enter Main Group",
          "iNote": ""
        }],
        MaleCount: [{
          "name": "Male Count",
          "placeholder": "Enter Male Count",
          "iNote": ""
        }],
        Malpractice: [{
          "name": "Malpractice",
          "placeholder": "Enter Malpractice",
          "iNote": ""
        }],
        Detained: [{
          "name": "Detained",
          "placeholder": "Enter Detained",
          "iNote": ""
        }],
        MaritalStatus: [{
          "name": "Marital Status",
          "placeholder": "Enter Marital Status",
          "iNote": ""
        }],
        MarkSheet: [{
          "name": "Mark Sheet",
          "placeholder": "Mark Sheet",
          "iNote": ""
        }],
        Marks: [{
          "name": "Marks",
          "placeholder": "Marks",
          "iNote": ""
        }],
        MarksInput: [{
          "name": "Marks Input",
          "placeholder": "Marks Input",
          "iNote": ""
        }],
        MarksRangeApplicable: [{
          "name": "Marks Range Applicable",
          "placeholder": "Enter Marks Range Applicable",
          "iNote": ""
        }],
        MarksSlab: [{
          "name": "Marks Slab",
          "placeholder": "Enter Marks Slab",
          "iNote": ""
        }],
        IsPractical: [{
          "name": "Is Practical",
          "placeholder": "Enter Is Practical",
          "iNote": ""
        }],
        MarkstoGradeConversionApplicable: [{
          "name": "Marks to Grade Conversion Applicable",
          "placeholder": "Enter if Marks to Grade Conversion Applicable",
          "iNote": ""
        }],
        MarkstoGradePointApplicable: [{
          "name": "Marks to Grade Point Applicable",
          "placeholder": "Enter if Marks to Grade Point Applicable",
          "iNote": ""
        }],
        MarksheetDesignation: [{
          "name": "Marksheet Designation",
          "placeholder": "Enter Marksheet Designation",
          "iNote": ""
        }],
        MarksheetPrinting: [{
          "name": "Marksheet Printing",
          "placeholder": "Enter Marksheet Printing",
          "iNote": ""
        }],
        Max: [{
          "name": "Max.",
          "placeholder": "Max.",
          "iNote": ""
        }],
        MaxPer: [{
          "name": "Max. %",
          "placeholder": "Enter Max. Percentage",
          "iNote": ""
        }],
        MaxCourse: [{
          "name": "Max. Course",
          "placeholder": "Enter Max. Course",
          "iNote": ""
        }],
        MaxLimitsForProgramExam: [{
          "name": "Max. Limits For Program Exam",
          "placeholder": "Enter Max. Limits For Program Exam",
          "iNote": ""
        }],
        MaxMarks: [{
          "name": "Max. Marks",
          "placeholder": "Enter Max. Marks",
          "iNote": ""
        }],
        MaxNoofCourse: [{
          "name": "Max. No. of Course",
          "placeholder": "Enter Max. No. of Course",
          "iNote": ""
        }],

        MaxGroupCredits: [{
          "name": "Max. Group Credits",
          "placeholder": "Enter Max. Group Credits",
          "iNote": ""
        }],
        MinGroupCredits: [{
          "name": "Min. Group Credits",
          "placeholder": "Enter Min. Group Credits",
          "iNote": ""
        }],



        MaxNoofCoursesforImprovement: [{
          "name": "Max. No. of Courses for Improvement",
          "placeholder": "Enter Max. No. of Courses for Improvement",
          "iNote": ""
        }],
        MaxNoofCoursesforReExam: [{
          "name": "Max. No. of Courses for ReExam",
          "placeholder": "Enter Max. No. of Courses for ReExam",
          "iNote": ""
        }],
        MaxNoofCoursesforRevaluation: [{
          "name": "Max. No. of Courses for Revaluation",
          "placeholder": "Enter Max. No. of Courses for Revaluation",
          "iNote": ""
        }],
        MaxNoofItems: [{
          "name": "Max.No. of Items",
          "placeholder": "Enter Max. No. of Items",
          "iNote": ""
        }],
        Medium: [{
          "name": "Medium",
          "placeholder": "Enter Medium",
          "iNote": ""
        }],
        MediumCode: [{
          "name": "Medium Code",
          "placeholder": "Enter Medium Code",
          "iNote": ""
        }],
        MeetingDate: [{
          "name": "Meeting Date",
          "placeholder": "Select Meeting Date",
          "iNote": ""
        }],
        MessageBody: [{
          "name": "Message Body",
          "placeholder": "Enter Message Details",
          "iNote": ""
        }],
        MiddleName: [{
          "name": "Middle Name",
          "placeholder": "Enter Middle Name",
          "iNote": ""
        }],
        MigrationDesignation: [{
          "name": "Migration Designation",
          "placeholder": "Enter Migration Designation",
          "iNote": ""
        }],
        Min: [{
          "name": "Min. (0 = Not Applicable)",
          "placeholder": "Enter Min. (0 = Not Applicable)",
          "iNote": ""
        }],
        MinPer: [{
          "name": "Min. % ",
          "placeholder": "Enter Minimum Percentage",
          "iNote": ""
        }],
        MinPer1: [{
          "name": "Minimum Percentage ",
          "placeholder": "Enter Minimum Percentage",
          "iNote": ""
        }],
        MinCourse: [{
          "name": "Min. Course",
          "placeholder": "Enter Minimum Course",
          "iNote": ""
        }],
        // for NEP Course
        SemesterNo: [{
          "name": "Semester No.",
          "placeholder": "Enter Semester No.",
          "iNote": ""
        }],
        MinCredit: [{
          "name": "Min. Credit",
          "placeholder": "Enter Minimum Credit",
          "iNote": ""
        }],
        MaxCredit: [{
          "name": "Max. Credit",
          "placeholder": "Enter Maximum Credit",
          "iNote": ""
        }],
        // end
        MinGrade: [{
          "name": "Min. Grade",
          "placeholder": "Enter Minimum Grade",
          "iNote": ""
        }],
        MinMarks: [{
          "name": "Min. Marks",
          "placeholder": "Enter Minimum Marks",
          "iNote": ""
        }],
        MinNoofCourses: [{
          "name": "Min. No. of Courses",
          "placeholder": "Enter Minimum No. of Courses",
          "iNote": ""
        }],
        MinNoofItems: [{
          "name": "Min. No. of Items",
          "placeholder": "Enter Minimum No. of Items",
          "iNote": ""
        }],
        MinPercentageZeroNotApplicable: [{
          "name": "Min. Percentage (0 = Not Applicable)",
          "placeholder": "Enter Minimum Percentage ",
          "iNote": ""
        }],
        MinPercentageofPreviousExam: [{
          "name": "Min. Percentage of Previous Exam",
          "placeholder": "Enter Minimum Percentage of Previous Examination",
          "iNote": ""
        }],
        Minority: [{
          "name": "Minority",
          "placeholder": "Enter Minority",
          "iNote": ""
        }],
        MinorityCode: [{
          "name": "Minority Code",
          "placeholder": "Enter Minority Code",
          "iNote": ""
        }],
        MobileNo: [{
          "name": "Mobile No.",
          "placeholder": "Enter Mobile No.",
          "iNote": ""
        }],
        Mode: [{
          "name": "Mode",
          "placeholder": "Enter Mode",
          "iNote": ""
        }],
        ModeofMessage: [{
          "name": "Mode of Message",
          "placeholder": "Enter Mode of Message",
          "iNote": ""
        }],
        Month: [{
          "name": "Month",
          "placeholder": "Enter Month",
          "iNote": ""
        }],
        MotherFirstName: [{
          "name": "Mother First Name",
          "placeholder": "Enter Mother First Name",
          "iNote": ""
        }],
        MotherLastName: [{
          "name": "Mother Last Name",
          "placeholder": "Enter Mother Last Name",
          "iNote": ""
        }],
        MotherMiddleName: [{
          "name": "Mother Middle Name",
          "placeholder": "Enter Mother Middle Name",
          "iNote": ""
        }],
        MotherName: [{
          "name": "Mother Name",
          "placeholder": "Enter Mother Name",
          "iNote": ""
        }],
        MotherNameInMarathi: [{
          "name": "Mother Name (Marathi)",
          "placeholder": "Enter Mother Name (Marathi)",
          "iNote": ""
        }],
        MotherTongue: [{
          "name": "Mother Tongue",
          "placeholder": "Enter Mother Tongue",
          "iNote": ""
        }],
        MultiMedium: [{
          "name": "Multi-Medium",
          "placeholder": "Enter Multi-Medium",
          "iNote": ""
        }],
        MustPass: [{
          "name": "Must Pass",
          "placeholder": "Enter if Must Pass",
          "iNote": ""
        }],
        Name: [{
          "name": "Name",
          "placeholder": "Enter Name",
          "iNote": " This is Name Information"
        }],
        NameInDevngari: [{
          "name": "Name In Devngari",
          "placeholder": "Enter Name In Devngari",
          "iNote": ""
        }],
        NameofCOE: [{
          "name": "Name of COE",
          "placeholder": "Enter Name of COE",
          "iNote": ""
        }],
        Nationality: [{
          "name": "Nationality",
          "placeholder": "Enter Nationality",
          "iNote": ""
        }],
        NewCenter: [{
          "name": "New Center",
          "placeholder": "Enter New Center",
          "iNote": ""
        }],
        NewSeatNo: [{
          "name": "New Seat No.",
          "placeholder": "Enter New Seat No.",
          "iNote": ""
        }],
        Next: "Next",
        //Next: [{
        //    "name": "Next",
        //    "placeholder": "Next",
        //    "iNote": ""
        //}],
        NoofATKTHead: [{
          "name": "No. of ATKT Head",
          "placeholder": "Enter No. of ATKT Head",
          "iNote": ""
        }],
        NoofCourseHeadsMaxCourseHeads: [{
          "name": "No. of Course/Heads(0 = Max.Course/Heads)",
          "placeholder": "Enter No. of Course/Heads(0 = Max.Course/Heads)",
          "iNote": ""
        }],
        NoofExamsofProgram: [{
          "name": "No. of Exams of Program",
          "placeholder": "Enter No. of Exams of Program",
          "iNote": ""
        }],
        NoofFailCategories: [{
          "name": "No. of Fail Categories",
          "placeholder": "Enter No. of Fail Categories",
          "iNote": ""
        }],
        NoofFailCategoriesOR: [{
          "name": "No. of Fail Categories OR",
          "placeholder": "Enter No. of Fail Categories OR",
          "iNote": ""
        }],
        NoofFailHeads: [{
          "name": "No. of Fail Heads",
          "placeholder": "Enter No. No. of Fail Heads",
          "iNote": ""
        }],
        NoofPassCategoriesZeroNotApplicable: [{
          "name": "No. of Pass Categories (0 = Not Applicable)",
          "placeholder": "Enter No. of Pass Categories (0 = Not Applicable)",
          "iNote": ""
        }],
        NoofPassHeadsZeroNotApplicable: [{
          "name": "No. of Pass Heads (0 = Not Applicable)",
          "placeholder": "Enter No. of Pass Heads ",
          "iNote": ""
        }],
        NoofStudents: [{
          "name": "No. of Students",
          "placeholder": "Enter No. of Students",
          "iNote": ""
        }],
        NoofSubjects: [{
          "name": "No. of Subjects",
          "placeholder": "Enter No. of Subjects",
          "iNote": ""
        }],
        NotConfirmed: [{
          "name": "Not Confirmed",
          "placeholder": "Enter Not Confirmed",
          "iNote": ""
        }],
        NotIncludeinResult: [{
          "name": "Not Include in Result",
          "placeholder": "Enter Not Include in Result",
          "iNote": ""
        }],
        NotIncludeinTotalGPA: [{
          "name": "Not Include in Total/GPA",
          "placeholder": "Enter Not Include in Total/GPA",
          "iNote": ""
        }],
        NoteMarkEntryScheduleFromTo: [{
          "name": "Note:  Mark Entry Schedule From",
          "placeholder": "Enter Mark Entry Schedule",
          "iNote": ""
        }],



        OldCenter: [{
          "name": "Old Center",
          "placeholder": "Enter Old Center",
          "iNote": ""
        }],
        OldSeatNo: [{
          "name": "Old Seat No.",
          "placeholder": "Enter Old Seat No.",
          "iNote": ""
        }],
        OnCET: [{
          "name": "On CET",
          "placeholder": "On CET",
          "iNote": ""
        }],
        OnMerit: [{
          "name": "On Merit",
          "placeholder": "On Merit",
          "iNote": ""
        }],
        Merit: [{
          "name": "Merit",
          "placeholder": "Merit",
          "iNote": ""
        }],
        OneYearCoursePattern: [{
          "name": "One Year Course Pattern",
          "placeholder": "Enter One Year Course Pattern",
          "iNote": ""
        }],
        OnlineHallTicketOpen: [{
          "name": "Online HallTicket Open",
          "placeholder": "Enter Online HallTicket Open",
          "iNote": ""
        }],
        OnlinePaymentConfirmDate: [{
          "name": "Online Payment Confirm Date",
          "placeholder": "Select Online Payment Confirm Date",
          "iNote": ""
        }],
        OnlineTransactionNo: [{
          "name": "Online Transaction No.",
          "placeholder": "Online Transaction No.",
          "iNote": ""
        }],
        TransactionNo: [{
          "name": "Transaction No.",
          "placeholder": "Transaction No.",
          "iNote": ""
        }],
        OnlyAbsentia: [{
          "name": "Only Absentia",
          "placeholder": "Enter Only Absentia",
          "iNote": ""
        }],
        OnlyCorrected: [{
          "name": "Only Corrected",
          "placeholder": "Enter Only Corrected",
          "iNote": ""
        }],
        OnlyForOfficeChecking: [{
          "name": "Only For Office Checking",
          "placeholder": "Enter Only For Office Checking",
          "iNote": ""
        }],
        OnlyforRepeaterStudents: [{
          "name": "Only for Repeater Students",
          "placeholder": "Enter Only for Repeater Students",
          "iNote": ""
        }],
        InCaseofYearlyProgram: [{
          "name": "In Case of Yearly Program",
          "placeholder": "Enter In Case of Yearly Program",
          "iNote": ""
        }],
        Ordinance: [{
          "name": "Ordinance",
          "placeholder": "Enter Ordinance",
          "iNote": ""
        }],
        OrdinanceApplicable: [{
          "name": "Ordinance Applicable",
          "placeholder": "Enter Ordinance Applicable",
          "iNote": ""
        }],
        OrdinanceCode: [{
          "name": "Ordinance Code",
          "placeholder": "Enter Ordinance Code",
          "iNote": ""
        }],
        OrdinanceCombineWith: [{
          "name": "Ordinance Combine With",
          "placeholder": "Enter Ordinance Combine With",
          "iNote": ""
        }],
        OrdinanceForNextHigherClass: [{
          "name": "Ordinance For Next Higher Class",
          "placeholder": "Enter Ordinance For Next Higher Class",
          "iNote": ""
        }],
        OrdinanceName: [{
          "name": "Ordinance Name",
          "placeholder": "Enter Ordinance Name",
          "iNote": ""
        }],
        OrdinanceType: [{
          "name": "Ordinance Type",
          "placeholder": "Enter Ordinance Type",
          "iNote": ""
        }],
        OtherDetails: [{
          "name": "Other Details",
          "placeholder": "Enter Other Details",
          "iNote": ""
        }],
        OtherThanHomeUniversityQuota: [{
          "name": "Other Than Home University Quota",
          "placeholder": "Enter Other Than Home University Quota",
          "iNote": ""
        }],
        OtherThanHomeUniversityQuotaInPercentage: [{
          "name": "Other Than Home University Quota In Percentage",
          "placeholder": "Enter Other Than Home University Quota In Percentage",
          "iNote": ""
        }],
        OtherUniversityQuota: [{
          "name": "Other University Quota",
          "placeholder": "Enter Other University Quota",
          "iNote": ""
        }],
        Others: [{
          "name": "Others",
          "placeholder": "Enter Others",
          "iNote": ""
        }],
        OutofTotalPerInCaseEntitleGracing: [{
          "name": "Out of Total % (0 = In Case Entitle Gracing)",
          "placeholder": "Enter Out of Total Percentage (0 = In Case Entitle Gracing)",
          "iNote": ""
        }],
        OutSideStudentMarksExemption: [{
          "name": "Out Side Student Marks Exemption",
          "placeholder": "Enter Out Side Student Marks Exemption",
          "iNote": ""
        }],
        Paper: [{
          "name": "Paper",
          "placeholder": "Enter Paper",
          "iNote": ""
        }],

        MarkingScheme: [{
          "name": "Marking Scheme",
          "placeholder": "Enter Marking Scheme",
          "iNote": ""
        }],
        PaperCode: [{
          "name": "Paper Code",
          "placeholder": "Enter Paper Code",
          "iNote": ""
        }],
        PaperMaxMarks: [{
          "name": "Paper Max. Marks",
          "placeholder": "Enter Paper Max. Marks",
          "iNote": ""
        }],
        PaperName: [{
          "name": "Paper Name",
          "placeholder": "Enter Paper Name",
          "iNote": ""
        }],
        ParallelDegreeApplicable: [{
          "name": "Parallel Degree Applicable",
          "placeholder": "Enter Parallel Degree Applicable",
          "iNote": ""
        }],
        ParentBody: [{
          "name": "Parent Body",
          "placeholder": "Enter Parent Body",
          "iNote": ""
        }],
        ParentCode: [{
          "name": "Parent Code",
          "placeholder": "Enter Parent Code",
          "iNote": ""
        }],
        ParentCodeApplicable: [{
          "name": "Parent Code Applicable",
          "placeholder": "Enter Parent Code Applicable",
          "iNote": ""
        }],
        PartNo: [{
          "name": "Part No",
          "placeholder": "Enter Part No.",
          "iNote": ""
        }],
        PartShortName: [{
          "name": "Part Short Name",
          "placeholder": "Enter Part Short Name",
          "iNote": ""
        }],
        PartTotal: [{
          "name": "Part Total :",
          "placeholder": "Enter Part Total",
          "iNote": ""
        }],
        PartTotalasIndividualHeadofPassing: [{
          "name": "Part Total as Individual Head of Passing",
          "placeholder": "Enter Part Total as Individual Head of Passing",
          "iNote": ""
        }],
        PartTotalConsiderforATKT: [{
          "name": "Part Total Consider for ATKT",
          "placeholder": "Enter Part Total Consider for ATKT",
          "iNote": ""
        }],
        PassClass: [{
          "name": "Pass Class",
          "placeholder": "Enter Pass Class",
          "iNote": ""
        }],
        PassMarks: [{
          "name": "Pass Marks",
          "placeholder": "Enter Pass Marks",
          "iNote": ""
        }],
        Passed: [{
          "name": "Passed",
          "placeholder": "Enter Passed",
          "iNote": ""
        }],
        PassoutYear: [{
          "name": "Passout Year",
          "placeholder": "",
          "iNote": ""
        }],
        CollegeWiseConvocationStudentCount: [{
          "name": "College Wise Convocation Student Count",
          "placeholder": "",
          "iNote": ""
        }],
        PassFlag: [{
          "name": "PassFlag",
          "placeholder": "Enter Pass Flag",
          "iNote": ""
        }],
        PassingPer: [{
          "name": "Passing %",
          "placeholder": "Enter Passing Percentage",
          "iNote": ""
        }],
        PassingCertificate: [{
          "name": "Passing Certificate",
          "placeholder": "Enter Passing Certificate",
          "iNote": ""
        }],
        PassingDesignation: [{
          "name": "Passing Designation",
          "placeholder": "Enter Passing Designation",
          "iNote": ""
        }],
        PassingHeadPerZeroNotApplicable: [{
          "name": "Passing Head %(0 = Not Applicable)",
          "placeholder": "Enter Passing Head Percentage",
          "iNote": ""
        }],
        PassingMonth: [{
          "name": "Passing Month",
          "placeholder": "Enter Passing Month",
          "iNote": ""
        }],
        PassingYear: [{
          "name": "Passing Year",
          "placeholder": "Enter Passing Year",
          "iNote": ""
        }],
        Password: [{
          "name": "Password",
          "placeholder": "Enter Password",
          "iNote": ""
        }],
        Pattern: [{
          "name": "Pattern",
          "placeholder": "Enter Pattern",
          "iNote": ""
        }],
        PatternCode: [{
          "name": "Pattern Code",
          "placeholder": "Enter Pattern Code",
          "iNote": ""
        }],
        PatternName: [{
          "name": "Pattern Name",
          "placeholder": "Enter Pattern Name",
          "iNote": ""
        }],
        Payment: [{
          "name": "Payment",
          "placeholder": "Enter Payment",
          "iNote": ""
        }],
        PaymentStatus: [{
          "name": "Payment Status",
          "placeholder": "Enter Payment Status",
          "iNote": ""
        }],
        PaymentType: [{
          "name": "Payment Type",
          "placeholder": "Enter Payment Type",
          "iNote": ""
        }],
        Pending: [{
          "name": "Pending",
          "placeholder": "Enter Pending",
          "iNote": ""
        }],
        PendingStudent: [{
          "name": "Pending Student",
          "placeholder": "Enter Pending Student",
          "iNote": ""
        }],
        Percentage: [{
          "name": "Percentage",
          "placeholder": "Enter Percentage",
          "iNote": ""
        }],
        PermanentAddress: [{
          "name": "Permanent Address",
          "placeholder": "Enter Permanent Address",
          "iNote": ""
        }],
        PersonalDetails: [{
          "name": "Personal Details",
          "placeholder": "Enter Personal Details",
          "iNote": ""
        }],
        Phone: [{
          "name": "Phone",
          "placeholder": "Enter Phone",
          "iNote": ""
        }],
        PhotoAndSignature: [{
          "name": "Photo & Signature",
          "placeholder": "Enter Photo & Signature",
          "iNote": ""
        }],
        PhysicalDisability: [{
          "name": "Physical Disability",
          "placeholder": "Enter Physical Disability",
          "iNote": ""
        }],
        PhysicalDisabilityCode: [{
          "name": "Physical Disability Code",
          "placeholder": "Enter Physical Disability Code",
          "iNote": ""
        }],
        PhysicalHandicapMerit: [{
          "name": "Physical Handicap Merit",
          "placeholder": "Enter Physical Handicap Merit",
          "iNote": ""
        }],
        PinCode: [{
          "name": "Pin Code",
          "placeholder": "Enter Pin Code",
          "iNote": ""
        }],
        PostGraduate: [{
          "name": "Post Graduate",
          "placeholder": "Enter Post Graduate",
          "iNote": ""
        }],
        PostOfficeList: [{
          "name": "Post Office List",
          "placeholder": "Enter Post Office List",
          "iNote": ""
        }],
        Postage: [{
          "name": "Postage",
          "placeholder": "Enter Postage",
          "iNote": ""
        }],
        PostalAddress: [{
          "name": "Postal Address",
          "placeholder": "Enter Postal Address",
          "iNote": ""
        }],
        Practical: [{
          "name": "Practical",
          "placeholder": "Enter Practical",
          "iNote": ""
        }],
        PracticalBatch: [{
          "name": "Practical Batch",
          "placeholder": "Enter Practical Batch",
          "iNote": ""
        }],
        Pre: [{
          "name": "Pre",
          "placeholder": "Enter Pre",
          "iNote": ""
        }],
        Prefix: [{
          "name": "Prefix",
          "placeholder": "Enter Prefix",
          "iNote": ""
        }],
        PreparedStatus: [{
          "name": "Prepared Status",
          "placeholder": "Enter Prepared Status",
          "iNote": ""
        }],
        Present: [{
          "name": "Present",
          "placeholder": "Enter Present",
          "iNote": ""
        }],
        PressCode: [{
          "name": "Press Code",
          "placeholder": "Enter Press Code",
          "iNote": ""
        }],
        PreviousExam: [{
          "name": "Previous Exam",
          "placeholder": "Enter Previous Exam",
          "iNote": ""
        }],
        PreviousExamCGPA: [{
          "name": "Previous Exam CGPA",
          "placeholder": "Enter Previous Exam CGPA",
          "iNote": ""
        }],
        PreviousExamMaxMarks: [{
          "name": "Previous Exam Max. Marks",
          "placeholder": "Enter Previous Exam Max. Marks",
          "iNote": ""
        }],
        PreviousExamObtMarks: [{
          "name": "Previous Exam Obt. Marks",
          "placeholder": "Enter Previous Exam Obt. Marks",
          "iNote": ""
        }],
        PreviousExamPercentage: [{
          "name": "Previous Exam Percentage",
          "placeholder": "Enter Previous Exam Percentage",
          "iNote": ""
        }],
        PreviousGrade: [{
          "name": "Previous Grade",
          "placeholder": "Enter Previous Grade",
          "iNote": ""
        }],
        PrincipalMobileNo: [{
          "name": "Principal Mobile No.",
          "placeholder": "Enter Principal Mobile No.",
          "iNote": ""
        }],
        PrincipalName: [{
          "name": "Principal Name",
          "placeholder": "Enter Principal Name",
          "iNote": ""
        }],
        Print: "Print",
        //Print: [{
        //    "name": "Print",
        //    "placeholder": "Print",
        //    "iNote": ""
        //}],
        PrintCharacterWithTotalMarks: [{
          "name": "Print Character With Total Marks",
          "placeholder": "Enter Print Character With Total Marks",
          "iNote": ""
        }],
        PrintCourse: [{
          "name": "Print Course",
          "placeholder": "Enter Print Course",
          "iNote": ""
        }],
        PrintGrade: [{
          "name": "Print Grade",
          "placeholder": "Enter Print Grade",
          "iNote": ""
        }],
        PrintResultDate: [{
          "name": "Print Result Date",
          "placeholder": "Select Print Result Date",
          "iNote": ""
        }],
        PrintSequenceNo: [{
          "name": "Print Sequence No.",
          "placeholder": "Enter Print Sequence No.",
          "iNote": ""
        }],
        PrinterCharacter: [{
          "name": "Printer Character",
          "placeholder": "Enter Printer Character",
          "iNote": ""
        }],
        Printing: [{
          "name": "Printing",
          "placeholder": "Printing",
          "iNote": ""
        }],
        PRN_No: [{
          "name": "Reg. No",
          "placeholder": "Enter Reg. No",
          "iNote": ""
        }],
        PRNNo: [{
          "name": "PRN No",
          "placeholder": "Enter Reg. No",
          "iNote": ""
        }],
        PRNNO: [{
          "name": "PRN No",
          "placeholder": "Enter PRN No",
          "iNote": ""
        }],
        PRNNote: [{
          "name": "(IF Reg. No Exist)",
          "placeholder": "Enter Reg. No",
          "iNote": ""
        }],
        UniversityPRNNo: [{
          "name": "Reg. No",
          "placeholder": "Enter Reg. No",
          "iNote": ""
        }],
        PRNRegistrationNo: [{
          "name": "PRN/Registration No.",
          "placeholder": "Enter PRN/Registration No.",
          "iNote": ""
        }],
        Process: "Process",
        //    [{
        //    "name": "Process",
        //    "placeholder": "Enter Process",
        //    "iNote": ""
        //}],
        Professional: [{
          "name": "Professional",
          "placeholder": "Enter Professional",
          "iNote": ""
        }],
        Program: [{
          "name": "Program",
          "placeholder": "Enter Program",
          "iNote": ""
        }],
        ProgramCode: [{
          "name": "Program Code",
          "placeholder": "Enter Program Code",
          "iNote": ""
        }],
        ProgramDetails: [{
          "name": "Program Details",
          "placeholder": "Enter Program Details",
          "iNote": ""
        }],
        ProgramExamStatus: [{
          "name": "Program Exam Status",
          "placeholder": "Enter Program Exam Status",
          "iNote": ""
        }],
        ProgramLevel: [{
          "name": "Program Level",
          "placeholder": "Enter Program Level",
          "iNote": ""
        }],
        ProgramNameInDevNagari: [{
          "name": "Program Name(DevNagari)",
          "placeholder": "Enter Program Name(DevNagari)",
          "iNote": ""
        }],
        ProgramPart: [{
          "name": "Program Part",
          "placeholder": "Enter Program Part",
          "iNote": ""
        }],
        ProgramPattern: [{
          "name": "Program Pattern",
          "placeholder": "Enter Program Pattern",
          "iNote": ""
        }],
        ProgramPatternName: [{
          "name": "Program Pattern Name",
          "placeholder": "Enter Program Pattern Name",
          "iNote": ""
        }],
        ProgramSemPart: [{
          "name": "Program Sem/Part",
          "placeholder": "Enter Program Sem/Part",
          "iNote": ""
        }],
        ProgramType: [{
          "name": "Program Type",
          "placeholder": "Enter Program Type",
          "iNote": ""
        }],
        ProgramCategory: [{
          "name": "Program Category",
          "placeholder": "Enter Program Category",
          "iNote": ""
        }],
        Provisional: [{
          "name": "Provisional",
          "placeholder": "Enter Provisional",
          "iNote": ""
        }],


        //Added For Exam Fee Structure 23Dec2022
        PaymentTerm: [{
          "name": "Payment Term",
          "placeholder": "Select Payment Term",
          "iNote": ""
        }],

        PaymentFromDate: [{
          "name": "Payment From Date",
          "placeholder": "Select Payment From Date",
          "iNote": ""
        }],
        PaymentToDate: [{
          "name": "Payment To Date",
          "placeholder": "Select Payment To Date",
          "iNote": ""
        }],
        //End
        QualifiedExamCode: [{
          "name": "Qualified Exam Code",
          "placeholder": "Enter Qualified Exam Code",
          "iNote": ""
        }],
        QualifiedExam: [{
          "name": "Qualified Exam,",
          "placeholder": "Enter Qualified Exam",
          "iNote": ""
        }],
        QualifyingExamWeightage: [{
          "name": "Qualifying Exam Weightage",
          "placeholder": "Enter Qualifying Exam Weightage",
          "iNote": ""
        }],
        Quantity: [{
          "name": "Quantity",
          "placeholder": "Enter Quantity",
          "iNote": ""
        }],
        Stock: [{
          "name": "Stock",
          "placeholder": "Enter Stock",
          "iNote": ""
        }],
        Reason: [{
          "name": "Reason",
          "placeholder": "Enter Reason",
          "iNote": ""
        }],
        ReasonCode: [{
          "name": "Reason Code",
          "placeholder": "Enter Reason Code",
          "iNote": ""
        }],
        Receipt: [{
          "name": "Receipt",
          "placeholder": "Enter Receipt",
          "iNote": ""
        }],
        ReceiptDate: [{
          "name": "Receipt Date",
          "placeholder": "Select Receipt Date",
          "iNote": ""
        }],
        ReceiptNo: [{
          "name": "Receipt No.",
          "placeholder": "Enter Receipt No.",
          "iNote": ""
        }],
        ReceiptDDDate: [{
          "name": "Receipt/DD Date",
          "placeholder": "Select Receipt/DD Date",
          "iNote": ""
        }],
        ReceiptDDNo: [{
          "name": "Receipt/DD No.",
          "placeholder": "Enter Receipt/DD No.",
          "iNote": ""
        }],
        DDDate: [{
          "name": "DD Date",
          "placeholder": "Select DD Date",
          "iNote": ""
        }],
        DDNo: [{
          "name": "DD No.",
          "placeholder": "Enter DD No.",
          "iNote": ""
        }],
        ReDegree: [{
          "name": "Re-Degree",
          "placeholder": "Enter Re-Degree",
          "iNote": ""
        }],
        ReExam: [{
          "name": "Re-Exam",
          "placeholder": "Enter Re-Exam",
          "iNote": ""
        }],
        ReExamFlag: [{
          "name": "Re-Exam Flag",
          "placeholder": "Enter Re-Exam Flag",
          "iNote": ""
        }],
        RefreshCaptcha: [{
          "name": "Refresh Captcha",
          "placeholder": "Refresh Captcha",
          "iNote": ""
        }],
        RegFormNo: [{
          "name": "Reg. Form No.",
          "placeholder": "Enter Reg. Form No.",
          "iNote": ""
        }],
        Registered: [{
          "name": "Registered",
          "placeholder": "Enter Registered",
          "iNote": ""
        }],
        RegistrationType: [{
          "name": "Registration Type",
          "placeholder": "Enter Registration Type",
          "iNote": ""
        }],
        RegularFees: [{
          "name": "Regular Fees",
          "placeholder": "Enter Regular Fees",
          "iNote": ""
        }],
        RegularToDistance: [{
          "name": "Regular To Distance",
          "placeholder": "Enter Regular To Distance",
          "iNote": ""
        }],
        Rejected: [{
          "name": "Rejected",
          "placeholder": "Enter Rejected",
          "iNote": ""
        }],
        Religion: [{
          "name": "Religion",
          "placeholder": "Enter Religion",
          "iNote": ""
        }],
        Remark: [{
          "name": "Remark",
          "placeholder": "Enter Remark",
          "iNote": ""
        }],
        RemarkFor: [{
          "name": "Remark For",
          "placeholder": "Enter Remark For",
          "iNote": ""
        }],
        Remove: "Remove",
        //    [{
        //    "name": "Remove",
        //    "placeholder": "Enter Remark For",
        //    "iNote": ""
        //}],
        ReportType: [{
          "name": "Report Type",
          "placeholder": "Enter Report Type",
          "iNote": ""
        }],
        ReportedBy: [{
          "name": "Reported By",
          "placeholder": "Enter Reported By",
          "iNote": ""
        }],
        ReportedDate: [{
          "name": "Reported Date",
          "placeholder": "Select Reported Date",
          "iNote": ""
        }],
        RequestedDate: [{
          "name": "Requested Date",
          "placeholder": "Select Requested Date",
          "iNote": ""
        }],
        Reservation: [{
          "name": "Reservation",
          "placeholder": "Enter Reservation",
          "iNote": ""
        }],
        ReservationCategory: [{
          "name": "Reservation Category",
          "placeholder": "Enter Reservation Category",
          "iNote": ""
        }],
        Reset: [{
          "name": "Reset",
          "placeholder": "Reset",
          "iNote": ""
        }],
        ResultCalculation: [{
          "name": "Result Calculation",
          "placeholder": "Enter Result Calculation",
          "iNote": ""
        }],
        ResultCalculationApplicable: [{
          "name": "Result Calculation Applicable",
          "placeholder": "Enter Result Calculation Applicable",
          "iNote": ""
        }],
        ResultDate: [{
          "name": "Result Date",
          "placeholder": "Select Result Date",
          "iNote": ""
        }],
        ResultGroup: [{
          "name": "Result Group",
          "placeholder": "Enter Result Group",
          "iNote": ""
        }],
        ResultGroupNo: [{
          "name": "Result Group No.",
          "placeholder": "Enter Result Group No.",
          "iNote": ""
        }],
        RevalDesignation: [{
          "name": "Reval Designation",
          "placeholder": "Enter Reval Designation",
          "iNote": ""
        }],
        RevaluationApplicable: [{
          "name": "Revaluation Applicable",
          "placeholder": "Enter Revaluation Applicable",
          "iNote": ""
        }],
        Run: [{
          "name": "Run",
          "placeholder": "Run",
          "iNote": ""
        }],
        SameasCorrespondence: [{
          "name": "Same as Correspondence?",
          "placeholder": "Enter Same as Correspondence",
          "iNote": ""
        }],
        Save: [{
          "name": "Save",
          "placeholder": "Save",
          "iNote": ""
        }],
        ScalingForPaperWithinCategories: [{
          "name": "Scaling For Paper Within Categories",
          "placeholder": "Enter Scaling For Paper Within Categories",
          "iNote": ""
        }],
        ScalingForRemainingCourseinSemPart: [{
          "name": "Scaling For Remaining Course in Sem/Part",
          "placeholder": "Enter Scaling For Remaining Course in Sem/Part",
          "iNote": ""
        }],
        ScalingParentagePer: [{
          "name": "Scaling Percentage (%)",
          "placeholder": "Enter Scaling Percentage (%)",
          "iNote": ""
        }],
        ScalingUpDown: [{
          "name": "Scaling Up/Down",
          "placeholder": "Enter Scaling Up/Down",
          "iNote": ""
        }],
        ScalingUpDownApplicable: [{
          "name": "Scaling Up/Down Applicable",
          "placeholder": "Enter Scaling Up/Down Applicable",
          "iNote": ""
        }],
        ScalingWithinCourse: [{
          "name": "Scaling Within Course",
          "placeholder": "Scaling Within Course",
          "iNote": ""
        }],
        ScheduleName: [{
          "name": "Schedule Name",
          "placeholder": "Enter Schedule Name",
          "iNote": ""
        }],
        SeatNo: [{
          "name": "Seat No.",
          "placeholder": "Enter Seat No.",
          "iNote": ""
        }],
        SeatNoAllocated: [{
          "name": "Seat No. Allocated",
          "placeholder": "Enter Seat No. Allocated",
          "iNote": ""
        }],
        SeatNoFrom: [{
          "name": "Seat No. From",
          "placeholder": "Enter Seat No. From",
          "iNote": ""
        }],
        SeatNoStartsFrom: [{
          "name": "Seat No. Starts From",
          "placeholder": "Enter Seat No. Starts From",
          "iNote": ""
        }],
        SeatNoTo: [{
          "name": "Seat No. To",
          "placeholder": "Enter Seat No. To",
          "iNote": ""
        }],
        SeatNoPRNNo: [{
          "name": "Seat No./Reg. No",
          "placeholder": "Enter Seat No./Reg. No",
          "iNote": ""
        }],
        SecondDegreeApplicable: [{
          "name": "Second Degree Applicable",
          "placeholder": "Enter Second Degree Applicable",
          "iNote": ""
        }],
        Section: [{
          "name": "Section",
          "placeholder": "Enter Section",
          "iNote": ""
        }],
        MethodName: [{
          "name": "Method Name",
          "placeholder": "Enter Method Name",
          "iNote": ""
        }],

        SectionCode: [{
          "name": "Section Code",
          "placeholder": "Enter Section Code",
          "iNote": ""
        }],
        MethodCode: [{
          "name": "Method Code",
          "placeholder": "Enter Method Name",
          "iNote": ""
        }],
        SeeRejected: [{
          "name": "See Rejected",
          "placeholder": "Enter See Rejected",
          "iNote": ""
        }],
        Select: "Select",
        //Select: [{
        //    "name": "Select",
        //    "placeholder": "Select",
        //    "iNote": ""
        //}],
        SelectEntity: [{
          "name": "Select Entity",
          "placeholder": "Select Entity",
          "iNote": ""
        }],
        SelectMode: [{
          "name": "Select Mode",
          "placeholder": "Select Mode",
          "iNote": ""
        }],
        SelectModule: [{
          "name": "Select Module",
          "placeholder": "Select Module",
          "iNote": ""
        }],
        SelectType: [{
          "name": "Select Type",
          "placeholder": "Select Type",
          "iNote": ""
        }],
        SelectUniversityType: [{
          "name": "Select University Type",
          "placeholder": "Select University Type",
          "iNote": ""
        }],
        SelectCollegeType: [{
          "name": "Select School Type",
          "placeholder": "Select School Type",
          "iNote": ""
        }],
        SemorPartExamInstance: [{
          "name": "Sem or Part/Exam Instance",
          "placeholder": "Enter Sem or Part/Exam Instance",
          "iNote": ""
        }],
        SemPart: [{
          "name": "Sem/Part",
          "placeholder": "Enter Sem/Part",
          "iNote": ""
        }],
        SemPartFrom: [{
          "name": "Sem/Part From",
          "placeholder": "Enter Sem/Part From",
          "iNote": ""
        }],
        SemPartShortName: [{
          "name": "Sem/Part Short Name",
          "placeholder": "Enter Sem/Part Short Name",
          "iNote": ""
        }],
        SendSMS: [{
          "name": "Send SMS",
          "placeholder": "Send SMS",
          "iNote": ""
        }],
        SendSMSEmail: "Send SMS/Email",
        //SendSMSEmail: [{
        //    "name": "Send SMS/Email",
        //    "placeholder": "Send SMS/Email",
        //    "iNote": ""
        //}],
        SeparateBox: [{
          "name": "SeparateBox",
          "placeholder": "Enter SeparateBox",
          "iNote": ""
        }],
        SequenceCode: [{
          "name": "Sequence Code",
          "placeholder": "Enter Sequence Code",
          "iNote": ""
        }],
        SequenceNo: [{
          "name": "Sequence No",
          "placeholder": "Enter Sequence No",
          "iNote": ""
        }],
        Series: [{
          "name": "Series",
          "placeholder": "Enter Series",
          "iNote": ""
        }],
        Session: [{
          "name": "Session",
          "placeholder": "Enter Session",
          "iNote": ""
        }],
        SFCDesignation: [{
          "name": "SFC Designation",
          "placeholder": "Enter SFC Designation",
          "iNote": ""
        }],
        ShortName: [{
          "name": "Short Name",
          "placeholder": "Enter Short Name",
          "iNote": ""
        }],
        Signature: [{
          "name": "Signature",
          "placeholder": "Signature",
          "iNote": ""
        }],
        SocialReservation: [{
          "name": "Social Reservation",
          "placeholder": "Enter Social Reservation",
          "iNote": ""
        }],
        SocialReservationMerit: [{
          "name": "Social Reservation Merit",
          "placeholder": "Enter Social Reservation Merit",
          "iNote": ""
        }],
        Specialization: [{
          "name": "Specialization",
          "placeholder": "Enter Specialization",
          "iNote": ""
        }],
        SpecializationApplicable: [{
          "name": "Specialization Applicable",
          "placeholder": "Enter Specialization Applicable",
          "iNote": ""
        }],
        SpecializationChangeApplicable: [{
          "name": "Specialization Change Applicable",
          "placeholder": "Enter Specialization Change Applicable",
          "iNote": ""
        }],
        SpecializationCode: [{
          "name": "Specialization Code",
          "placeholder": "Enter Specialization Code",
          "iNote": ""
        }],
        SpecializationEligibility: [{
          "name": "Specialization Eligibility",
          "placeholder": "Enter Specialization Eligibility",
          "iNote": ""
        }],
        SpecializationLabel: [{
          "name": "Specialization Label",
          "placeholder": "Enter Specialization Label",
          "iNote": ""
        }],
        SpecializationNameByLanguage: [{
          "name": "Specialization Name By Language",
          "placeholder": "Enter Specialization Name By Language",
          "iNote": ""
        }],
        SpecializationWiseSyllabusApplicable: [{
          "name": "Specialization Wise Syllabus Applicable",
          "placeholder": "Enter Specialization Wise Syllabus Applicable",
          "iNote": ""
        }],
        SrNo: [{
          "name": "Sr. No.",
          "placeholder": "Enter Sr. No.",
          "iNote": ""
        }],
        SrNoFrom: [{
          "name": "Sr. No. From",
          "placeholder": "Enter Sr. No. From",
          "iNote": ""
        }],
        StartDate: [{
          "name": "Start Date",
          "placeholder": "Select Start Date",
          "iNote": ""
        }],
        StartTime: [{
          "name": "Start Time",
          "placeholder": "Select Start Time",
          "iNote": ""
        }],
        State: [{
          "name": "State",
          "placeholder": "Enter State",
          "iNote": ""
        }],
        Status: [{
          "name": "Status",
          "placeholder": "Enter Status",
          "iNote": ""
        }],
        SyllabusStatus: [{
          "name": "Syllabus Status",
          "placeholder": "Enter Syllabus Status",
          "iNote": ""
        }],
        NETSETPassed: [{
          "name": "Is NET/SET Passed ?",
          "placeholder": "NET / SET Passed",
          "iNote": ""
        }],

        StudentStatusFlag: [{
          "name": "Student Type",
          "placeholder": "Enter StudentStatusFlag",
          "iNote": ""
        }],


        STDCode: [{
          "name": "STD Code",
          "placeholder": "Enter STD Code",
          "iNote": ""
        }],

        StudentActivity: [{
          "name": "Student Activity",
          "placeholder": "Enter Student Activity",
          "iNote": ""
        }],
        StudentActivityCode: [{
          "name": "Student Activity Code",
          "placeholder": "Enter Student Activity Code",
          "iNote": ""
        }],
        StudentActivityMaxMarks: [{
          "name": "Student Activity Max. Marks",
          "placeholder": "Enter Student Activity Max. Marks",
          "iNote": ""
        }],
        StudentActivityName: [{
          "name": "Student Activity Name",
          "placeholder": "Enter Student Activity Name",
          "iNote": ""
        }],
        StudentAdmissionCountforAcademicYear: [{
          "name": "Student Admission Count for Academic Year",
          "placeholder": "Enter Student Admission Count for Academic Year",
          "iNote": ""
        }],
        StudentConvocationNo: [{
          "name": "Student Convocation No.",
          "placeholder": "Enter Student Convocation No.",
          "iNote": ""
        }],
        StudentCount: [{
          "name": "Student Count",
          "placeholder": "Enter Student Count",
          "iNote": ""
        }],
        StudentSeatNolist: [{
          "name": "Student Seat No list",
          "placeholder": "Student Seat No list",
          "iNote": ""
        }],
        Studentlist: [{
          "name": "Student list",
          "placeholder": "Student list",
          "iNote": ""
        }],
        StudentFirstName: [{
          "name": "Student First Name",
          "placeholder": "Enter Student First Name",
          "iNote": ""
        }],
        StudentFullName: [{
          "name": "Student Full Name",
          "placeholder": "Enter Student Full Name",
          "iNote": ""
        }],

        StudentMiddleName: [{
          "name": "Student Middle Name",
          "placeholder": "Enter Student Middle Name",
          "iNote": ""
        }],

        StudentLastName: [{
          "name": "Student Last Name",
          "placeholder": "Enter Student Last Name",
          "iNote": ""
        }],
        StudentList: [{
          "name": "Student List",
          "placeholder": "Enter Student List",
          "iNote": ""
        }],
        StudentListforAcademicYear: [{
          "name": "Student List for Academic Year",
          "placeholder": "Enter Student List for Academic Year",
          "iNote": ""
        }],
        StudentMarks: [{
          "name": "Student Marks",
          "placeholder": "Enter Student Marks",
          "iNote": ""
        }],
        EntryLevel: [{
          "name": "Entry Level",
          "placeholder": "Enter Entry Level",
          "iNote": ""
        }],
        StudentMobileNo: [{
          "name": "Student Mobile No.",
          "placeholder": "Enter Student Mobile No.",
          "iNote": ""
        }],
        StudentName: [{
          "name": "Student Name",
          "placeholder": "Enter Student Name",
          "iNote": ""
        }],
        StudentPhoto: [{
          "name": "Student Photo",
          "placeholder": "Enter Student Photo",
          "iNote": ""
        }],
        StudentRegionalName: [{
          "name": "Student Regional Name",
          "placeholder": "Enter Student Regional Name",
          "iNote": ""
        }],
        StudentSeatNo: [{
          "name": "Student Seat No.",
          "placeholder": "Enter Student Seat No.",
          "iNote": ""
        }],
        StudentSignature: [{
          "name": "Student Signature",
          "placeholder": "Enter Student Signature",
          "iNote": ""
        }],
        StudentType: [{
          "name": "Student Type",
          "placeholder": "Enter Student Type",
          "iNote": ""
        }],
        StudyCenter: [{
          "name": "Study Center",
          "placeholder": "Enter Study Center",
          "iNote": ""
        }],
        SubCaste: [{
          "name": "Sub Caste",
          "placeholder": "Enter Sub Caste",
          "iNote": ""
        }],
        SubGroup: [{
          "name": "Sub Group",
          "placeholder": "Enter Sub Group",
          "iNote": ""
        }],
        SubPaperApplicable: [{
          "name": "Sub Paper Applicable",
          "placeholder": "Enter Sub Paper Applicable",
          "iNote": ""
        }],
        Submit: "Submit",
        //Submit: [{
        //    "name": "Submit",
        //    "placeholder": "Submit",
        //    "iNote": ""
        //}],
        SuperLateFeesAmount: [{
          "name": "Super Late Fees",
          "placeholder": "Enter Super Late Fees",
          "iNote": ""
        }],
        SuperLateFeesDate: [{
          "name": "Super Late Fees Date",
          "placeholder": "Select Super Late Fees Date",
          "iNote": ""
        }],
        SuperSuperLateFeesAmount: [{
          "name": "Super Super Late Fees Amount",
          "placeholder": "Enter Super Super Late Fees Amount",
          "iNote": ""
        }],
        SuperSuperLateFeesDate: [{
          "name": "Super Super Late Fees Date",
          "placeholder": "Select Super Super Late Fees Date",
          "iNote": ""
        }],
        Syllabus: [{
          "name": "Syllabus",
          "placeholder": "Enter Syllabus",
          "iNote": ""
        }],
        SyllabusName: [{
          "name": "Syllabus Name",
          "placeholder": "Enter Syllabus Name",
          "iNote": ""
        }],
        SyllabusNameShortName: [{
          "name": "Syllabus Name Short Name",
          "placeholder": "Enter Syllabus Name Short Name",
          "iNote": ""
        }],

        //Added For Statistical Summary Report
        StatisticalSummary: [{
          "name": "Statistical Summary",
          "placeholder": "Statistical Summary",
          "iNote": ""
        }],
        //End
        Tahsil: [{
          "name": "Tahsil",
          "placeholder": "Enter Tahsil",
          "iNote": ""
        }],
        TeachingDays: [{
          "name": "Teaching Days",
          "placeholder": "Enter Teaching Days",
          "iNote": ""
        }],
        TeachingExpInMonths: [{
          "name": "Teaching Exp. (In Months)",
          "placeholder": "Enter Teaching Exp. (In Months)",
          "iNote": ""
        }],
        ExaminationExpInMonths: [{
          "name": "Examination Exp. (In Months)",
          "placeholder": "Enter Examination Exp. (In Months)",
          "iNote": ""
        }],
        Termwork: [{
          "name": "Term work",
          "placeholder": "Enter Term work",
          "iNote": ""
        }],
        Theory: [{
          "name": "Theory",
          "placeholder": "Enter Theory",
          "iNote": ""
        }],
        TimeTableStatus: [{
          "name": "Time Table Status",
          "placeholder": "Select Time Table Status",
          "iNote": ""
        }],
        To: [{
          "name": "To",
          "placeholder": "Enter To",
          "iNote": ""
        }],
        ToConvocationNo: [{
          "name": "To Convocation No",
          "placeholder": "Enter To Convocation No",
          "iNote": ""
        }],
        ToDate: [{
          "name": "To Date",
          "placeholder": "Select To Date",
          "iNote": ""
        }],
        ToSeatNo: [{
          "name": "To Seat No.",
          "placeholder": "Enter To Seat No.",
          "iNote": ""
        }],
        ToSemPart: [{
          "name": "To Sem/Part",
          "placeholder": "Enter To Sem/Part",
          "iNote": ""
        }],
        TotalAmount: [{
          "name": "Total Amount",
          "placeholder": "Enter Total Amount",
          "iNote": ""
        }],
        TotalAppliedStudents: [{
          "name": "Total Applied Students",
          "placeholder": "Enter Total Applied Students",
          "iNote": ""
        }],
        TotalCount: [{
          "name": "Total Count",
          "placeholder": "Enter Total Count",
          "iNote": ""
        }],
        TotalCredits: [{
          "name": "Total Credits",
          "placeholder": "Enter Total Credits",
          "iNote": ""
        }],
        TotalFeesAmount: [{
          "name": "Total Fees Amount",
          "placeholder": "Enter Total Fees Amount",
          "iNote": ""
        }],
        TotalLateFeesAmount: [{
          "name": "Total Late Fees Amount",
          "placeholder": "Enter Total Late Fees Amount",
          "iNote": ""
        }],
        TotalMarks: [{
          "name": "Total Marks",
          "placeholder": "Enter Total Marks",
          "iNote": ""
        }],
        TotalNoofCredits: [{
          "name": "Total No of Credits",
          "placeholder": "Enter Total No of Credits",
          "iNote": ""
        }],
        TotalofMaxMarks: [{
          "name": "Total of Max Marks",
          "placeholder": "Enter Total of Max Marks",
          "iNote": ""
        }],
        TotalPaidAmount: [{
          "name": "Total Paid Amount",
          "placeholder": "Enter Total Paid Amount",
          "iNote": ""
        }],
        TotalProfileCompleteStudents: [{
          "name": "Total Profile Complete Students",
          "placeholder": "Enter Total Profile Complete Students",
          "iNote": ""
        }],
        TotalProfileInCompleteStudents: [{
          "name": "Total Profile InComplete Students",
          "placeholder": "Enter Total Profile InComplete Students",
          "iNote": ""
        }],
        TotalQuantity: [{
          "name": "Total Quantity",
          "placeholder": "Enter Total Quantity",
          "iNote": ""
        }],
        TotalRegisteredStudents: [{
          "name": "Total Registered Students",
          "placeholder": "Enter Total Registered Students",
          "iNote": ""
        }],
        TotalStudent: [{
          "name": "Total Students",
          "placeholder": "Enter Total Students",
          "iNote": ""
        }],
        SearchStudent: [{
          "name": "Search Student",
          "placeholder": "Search Student Name",
          "iNote": ""
        }],
        TransferDesignation: [{
          "name": "Transfer Designation",
          "placeholder": "Enter Transfer Designation",
          "iNote": ""
        }],
        TransgenderCount: [{
          "name": "Transgender Count",
          "placeholder": "Enter ransgender Count",
          "iNote": ""
        }],
        Type: [{
          "name": "Type",
          "placeholder": "Enter Type",
          "iNote": ""
        }],
        TypetheAbovetext: [{
          "name": "Type the Above text",
          "placeholder": "Type the Above text",
          "iNote": ""
        }],
        UknowvaWebServiceURL: [{
          "name": "Uknowva WebService URL",
          "placeholder": "Enter Uknowva WebService URL",
          "iNote": ""
        }],
        UnderGraduate: [{
          "name": "Under Graduate",
          "placeholder": "Enter Under Graduate",
          "iNote": ""
        }],
        UnfairType: [{
          "name": "Unfair Type",
          "placeholder": "Enter Unfair Type",
          "iNote": ""
        }],
        Unit: [{
          "name": "Unit",
          "placeholder": "Enter Unit",
          "iNote": ""
        }],
        UnitofMeasurement: [{
          "name": "Unit of Measurement",
          "placeholder": "Enter Unit of Measurement",
          "iNote": ""
        }],
        UniversityAmount: [{
          "name": "University Amount",
          "placeholder": "Enter University Amount",
          "iNote": ""
        }],
        UniversityCode: [{
          "name": "University Code",
          "placeholder": "Enter University Code",
          "iNote": ""
        }],
        UniversityDistrict: [{
          "name": "University District",
          "placeholder": "Enter University District",
          "iNote": ""
        }],
        UniversityExam: [{
          "name": "University Exam",
          "placeholder": "Enter University Exam",
          "iNote": ""
        }],
        UniversityExamApplicable: [{
          "name": "University Exam Applicable",
          "placeholder": "Enter University Exam Applicable",
          "iNote": ""
        }],
        ExamTypeFlag: [{
          "name": "Exam Type Flag",
          "placeholder": "Select Exam Type Flag",
          "iNote": ""
        }],
        UniversityFees: [{
          "name": "University Fees",
          "placeholder": "Enter University Fees",
          "iNote": ""
        }],
        UniversityFlag: [{
          "name": "University Flag",
          "placeholder": "Enter University Flag",
          "iNote": ""
        }],
        Unlock: [{
          "name": "Unlock",
          "placeholder": "Enter Unlock",
          "iNote": ""
        }],
        UnlockedBy: [{
          "name": "Unlocked By",
          "placeholder": "Enter Unlocked By",
          "iNote": ""
        }],
        UnlockedDate: [{
          "name": "Unlocked Date",
          "placeholder": "Select Unlocked Date",
          "iNote": ""
        }],
        Unregister: [{
          "name": "Unregister",
          "placeholder": "Enter Unregister",
          "iNote": ""
        }],
        UpToDate: [{
          "name": "Up To Date",
          "placeholder": "Select Up To Date",
          "iNote": ""
        }],
        Update: [{
          "name": "Update",
          "placeholder": "Update",
          "iNote": ""
        }],
        UpdateSeatNo: "Update Seat No",
        //    [{
        //    "name": "Update Seat No.",
        //    "placeholder": "Update Seat No.",
        //    "iNote": ""
        //}],
        UrbanRuralType: [{
          "name": "Urban Rural Type",
          "placeholder": "Enter Urban Rural Type",
          "iNote": ""
        }],
        UseBalanceMarks: [{
          "name": "Use Balance Marks",
          "placeholder": "Enter Use Balance Marks",
          "iNote": ""
        }],
        UseOrdinanceMarksinClassCalculation: [{
          "name": "Use Ordinance Marks in Class Calculation",
          "placeholder": "Enter Use Ordinance Marks in Class Calculation",
          "iNote": ""
        }],
        UserExpiryDate: [{
          "name": "Login Expiry Date",
          "placeholder": "Select Login Expiry Date",
          "iNote": ""
        }],
        UserGroup: [{
          "name": "User Group",
          "placeholder": "Enter User Group",
          "iNote": ""
        }],
        UserGroupName: [{
          "name": "User Group Name",
          "placeholder": "Enter User Group Name",
          "iNote": ""
        }],
        UserName: [{
          "name": "User Name",
          "placeholder": "Enter User Name",
          "iNote": ""
        }],
        UserType: [{
          "name": "User Type",
          "placeholder": "Enter User Type",
          "iNote": ""
        }],
        ValidateOTP: [{
          "name": "Validate OTP",
          "placeholder": "Validate OTP",
          "iNote": ""
        }],
        Verified: [{
          "name": "Verified",
          "placeholder": "Verified",
          "iNote": ""
        }],
        VerifiedRejected: [{
          "name": "Verified/Rejected",
          "placeholder": "Verified/Rejected",
          "iNote": ""
        }],
        Verifiedby: [{
          "name": "Verified By",
          "placeholder": "Verified By",
          "iNote": ""
        }],

        ViewLetter: "View Letter",
        //    [{
        //    "name": "View Letter",
        //    "placeholder": "View Letter",
        //    "iNote": ""
        //}],
        ViewStudents: "View Students",
        //    [{
        //    "name": "View Students",
        //    "placeholder": "View Students",
        //    "iNote": ""
        //}],
        Website: [{
          "name": "Website",
          "placeholder": "Website",
          "iNote": ""
        }],
        WithPRN: [{
          "name": "With Reg. No",
          "placeholder": "Enter With Reg. No",
          "iNote": ""
        }],
        WithoutDistanceEducation: [{
          "name": "Without Distance Education",
          "placeholder": "Enter Without Distance Education",
          "iNote": ""
        }],
        WithoutPRN: [{
          "name": "Without Reg. No",
          "placeholder": "Enter Without Reg. No",
          "iNote": ""
        }],
        Year: [{
          "name": "Year",
          "placeholder": "Enter Year",
          "iNote": ""
        }],
        YearsToComplete: [{
          "name": "Year(s) To Complete",
          "placeholder": "Enter Year(s) To Complete",
          "iNote": ""
        }],
        YearlyNotCumulativeCGPA: [{
          "name": "Yearly (Not Cumulative) CGPA",
          "placeholder": "Enter Yearly (Not Cumulative) CGPA",
          "iNote": ""
        }],
        YearlyResultCalculation: [{
          "name": "Yearly Result Calculation",
          "placeholder": "Enter Yearly Result Calculation",
          "iNote": ""
        }],
        Zone: [{
          "name": "Zone",
          "placeholder": "Enter Zone",
          "iNote": ""
        }],
        UniversityStateFlag: [{
          "name": "University State Geography",
          "placeholder": "Enter University State Geography",
          "iNote": ""
        }],
        AdmissionNo: [{
          "name": "Admission No.",
          "placeholder": "Enter Admission No.",
          "iNote": ""
        }],
        Authenticate: [{
          "name": "Authenticate",
          "placeholder": "Enter Authenticate",
          "iNote": ""
        }],
        Board: [{
          "name": "Board",
          "placeholder": "Enter Board",
          "iNote": ""
        }],
        EnrollNo: [{
          "name": "Enroll No.",
          "placeholder": "Enter Enroll No.",
          "iNote": ""
        }],
        Female: [{
          "name": "Female",
          "placeholder": "Enter Female",
          "iNote": ""
        }],
        Male: [{
          "name": "Male",
          "placeholder": "Enter Male",
          "iNote": ""
        }],
        NoofSections: [{
          "name": "No. of Sections",
          "placeholder": "Enter No. of Sections",
          "iNote": ""
        }],
        RegularOpen: [{
          "name": "Regular/Open",
          "placeholder": "Enter Regular/Open",
          "iNote": ""
        }],
        SecLanguage: [{
          "name": "Sec. Language",
          "placeholder": "Enter Secondry Language",
          "iNote": ""
        }],
        SSCDetails: [{
          "name": "SSC Details",
          "placeholder": "Enter SSC Details",
          "iNote": ""
        }],
        StudentDistrict: [{
          "name": "Student District",
          "placeholder": "Enter Student District",
          "iNote": ""
        }],
        Community: [{
          "name": "Community",
          "placeholder": "Enter Community",
          "iNote": ""
        }],
        CoursewiseCount: [{
          "name": "Course wise Count",
          "placeholder": "Enter Course wise Count",
          "iNote": ""
        }],
        CenterCode: [{
          "name": "Center Code",
          "placeholder": "Enter Center Code",
          "iNote": ""
        }],
        IYearTotal: [{
          "name": "I Year Total",
          "placeholder": "Enter Ist Year Total",
          "iNote": ""
        }],
        IIYearTotal: [{
          "name": "II Year Total",
          "placeholder": "Enter IInd Year Total",
          "iNote": ""
        }],
        ZoneCode: [{
          "name": "Zone Code",
          "placeholder": "Enter Zone Code",
          "iNote": ""
        }],
        ZoneCount: [{
          "name": "Zone Count",
          "placeholder": "Enter Zone Count",
          "iNote": ""
        }],
        IIYearGen: [{
          "name": "II Year Gen",
          "placeholder": "Enter IInd Year Gen",
          "iNote": ""
        }],
        IYearGen: [{
          "name": "I Year Gen ",
          "placeholder": "Enter Ist Year Gen ",
          "iNote": ""
        }],
        CollegewiseadmissioncountforAcademicYear: [{
          "name": "School wise Admission Count for  Academic Year",
          "placeholder": "School wise Admission Count for  Academic Year",
          "iNote": ""
        }],
        CollegewiseAdmissionFeesforAcademicYear: [{
          "name": "School wise Admission Fees for  Academic Year",
          "placeholder": "",
          "iNote": ""
        }],
        Collegewiseexamformcountforexaminstance: [{
          "name": "School Wise Exam Form Count for Exam Instance",
          "placeholder": "School Wise Exam Form Count for Exam Instance",
          "iNote": ""
        }],
        CollegeWiseResultQueryCountForExamInstance: [{
          "name": "School Wise Resul Query Count For Exam Instance",
          "placeholder": "School Wise Resul Query Count For Exam Instance",
          "iNote": ""
        }],
        CategoryMaxMarks: [{
          "name": "Category Max Marks",
          "placeholder": "Enter Category Max Marks",
          "iNote": ""
        }],
        SectionMaxMarks: [{
          "name": "Section Max Marks",
          "placeholder": "Enter Section Max Marks",
          "iNote": ""
        }],
        OtherCaste: [{
          "name": "Other Caste",
          "placeholder": "Enter Other Caste",
          "iNote": ""
        }],
        Module: [{
          "name": "Module",
          "placeholder": "Enter Module",
          "iNote": ""
        }],
        ForeignAddress: [{
          "name": "Foreign Address",
          "placeholder": "Enter Foreign Address",
          "iNote": ""
        }],
        VisaNo: [{
          "name": "Visa No",
          "placeholder": "Enter Visa Number",
          "iNote": ""
        }],
        VisaValidity: [{
          "name": "Visa Validity",
          "placeholder": "Enter Visa Validity",
          "iNote": ""
        }],
        PassportNo: [{
          "name": "Passport No",
          "placeholder": "Enter Passport Number",
          "iNote": ""
        }],
        PassportValidity: [{
          "name": "Passport Validity",
          "placeholder": "Enter Passport Validity",
          "iNote": ""
        }],
        SubModule: [{
          "name": "Sub Module ",
          "placeholder": "Enter Sub Module",
          "iNote": ""
        }],
        EducationType: [{
          "name": "Education Type",
          "placeholder": "Enter Education Type",
          "iNote": ""
        }],
        PreviousExamDegree: [{
          "name": "Previous Exam/Degree",
          "placeholder": "Enter Previous Exam/Degree",
          "iNote": ""
        }],
        UniversityBoard: [{
          "name": "University/Board",
          "placeholder": "Enter University/Board",
          "iNote": ""
        }],
        NameofSchoolCollege: [{
          "name": "Name of School/College",
          "placeholder": "Enter Name of School/College",
          "iNote": ""
        }],
        School: [{
          "name": "School",
          "placeholder": "Enter Name of School",
          "iNote": ""
        }],
        UniversityName: [{
          "name": "University/Board Name",
          "placeholder": "Enter University/Board Name",
          "iNote": ""
        }],

        UniversityNameInstitute: [{
          "name": "University/Institute Name ",
          "placeholder": "Enter University/Institute Name",
          "iNote": ""
        }],

        UniversityNameInstituteCity: [{
          "name": "University/Institute City ",
          "placeholder": "Enter University/Institute City",
          "iNote": ""
        }],
        QualifyingExam: [{
          "name": "Qualifying Exam",
          "placeholder": "Enter Qualifying Exam",
          "iNote": ""
        }],
        SeatNoLastExamRollNo: [{
          "name": "Seat No. (Last Exam)/Roll No.",
          "placeholder": "Enter Seat No. (Last Exam)/Roll No.",
          "iNote": ""
        }],
        Outof: [{
          "name": "Out of Marks",
          "placeholder": "Enter Out of Marks",
          "iNote": ""
        }],
        Report: [{
          "name": "Report",
          "placeholder": "Enter Report",
          "iNote": ""
        }],
        ObtainedMarks: [{
          "name": "Obt. Marks",
          "placeholder": "Enter Obtained Marks",
          "iNote": ""
        }],
        CGPA: [{
          "name": "CGPA",
          "placeholder": "Enter CGPA",
          "iNote": ""
        }],
        MinCGPA: [{
          "name": "Minimum CGPA",
          "placeholder": "Enter Min. CGPA",
          "iNote": ""
        }],
        Upload: [{
          "name": "Upload",
          "placeholder": "Upload",
          "iNote": ""
        }],
        AttachedDocument: [{
          "name": "Attached Document",
          "placeholder": "Enter Attached Document",
          "iNote": ""
        }],
        MenuName: [{
          "name": "Menu Name",
          "placeholder": "Menu Name",
          "iNote": ""
        }],
        Add: "Add",
        //Add: [{
        //    "name": "Add",
        //    "placeholder": "Add",
        //    "iNote": ""
        //}],
        Edit: "Edit",
        //Edit: [{
        //    "name": "Edit",
        //    "placeholder": "Edit",
        //    "iNote": ""
        //}],
        ReadOnly: "ReadOnly",
        //ReadOnly: [{
        //    "name": "ReadOnly",
        //    "placeholder": "ReadOnly",
        //    "iNote": ""
        //}],
        RejcetedReason: [{
          "name": "Rejected Reason",
          "placeholder": "Enter Rejected Reason",
          "iNote": ""
        }],
        NonGranted: [{
          "name": "Non Grantable",
          "placeholder": "Enter Non Grantable",
          "iNote": ""
        }],
        Autonomous: [{
          "name": "Autonomous",
          "placeholder": "Enter Autonomous",
          "iNote": ""
        }],
        CAPCenter: [{
          "name": "CAP Center",
          "placeholder": "Enter CAP Center",
          "iNote": ""
        }],
        FinalResult: [{
          "name": "Final Result",
          "placeholder": "Enter Final Result",
          "iNote": ""
        }],
        EntityAccessRights: [{
          "name": "Entity Access Rights",
          "placeholder": "Enter Entity Access Rights",
          "iNote": ""
        }],
        StudentFormDetails: [{
          "name": "Student Form Details",
          "placeholder": "Enter Student Form Details",
          "iNote": ""
        }],
        SystemProgram: [{
          "name": "System Program",
          "placeholder": "Enter System Program",
          "iNote": ""
        }],
        ApplicationFormNo: [{
          "name": "Application Form No.",
          "placeholder": "Enter Application Form No.",
          "iNote": ""
        }],
        RevaluationOnly: [{
          "name": "Revaluation Only",
          "placeholder": "Enter Revaluation Only",
          "iNote": ""
        }],
        OrdinanceNotApplicable: [{
          "name": "Ordinance Not Applicable",
          "placeholder": "Enter Ordinance Not Applicable",
          "iNote": ""
        }],
        GraceApplicable: [{
          "name": "Grace Applicable",
          "placeholder": "Enter Grace Applicable",
          "iNote": ""
        }],
        ModificationOnly: [{
          "name": "Modification Only",
          "placeholder": "Enter Modification Only",
          "iNote": ""
        }],
        HeldBackOnly: [{
          "name": "Result Reserved",
          "placeholder": "Enter Result Reserved",
          "iNote": ""
        }],
        MarksSheetView: [{
          "name": "Marks Sheet View",
          "placeholder": "Enter Marks Sheet View",
          "iNote": ""
        }],
        YearTotalTHPR: [{
          "name": "Year Total (TH + PR),",
          "placeholder": "Enter Year Total (TH + PR),",
          "iNote": ""
        }],
        SpecializationTotalTHPR: [{
          "name": "Specialization Total (TH + PR), ",
          "placeholder": "Enter Specialization Total (TH + PR), ",
          "iNote": ""
        }],
        RefundApplicable: [{
          "name": "Refund Applicable",
          "placeholder": "Enter Refund Applicable",
          "iNote": ""
        }],
        RevalualtionApplyNoDays: [{
          "name": "No. Of Days to Apply for Revaluation ",
          "placeholder": "Enter No. Of Days to Apply for Revaluation",
          "iNote": ""
        }],
        ResultQueryApplyNoDays: [{
          "name": "No. Of Day to Apply for Result Query ",
          "placeholder": "Enter No. Of Day to Apply for Result Query",
          "iNote": ""
        }],
        SemPartSubjectCount: [{
          "name": "Sem/Part Subject Count,",
          "placeholder": "Enter Sem/Part Subject Count",
          "iNote": ""
        }],
        FeeApplyBy: [{
          "name": "Fee Apply By",
          "placeholder": "Enter Fee Apply By",
          "iNote": ""
        }],
        ResultQueryType: [{
          "name": "Result Query Type",
          "placeholder": "Enter Result Query Type",
          "iNote": ""
        }],
        Total: [{
          "name": "Total",
          "placeholder": "Enter Total",
          "iNote": ""
        }],
        ApplcationForm: [{
          "name": "Application Form",
          "placeholder": "Enter Application Form",
          "iNote": ""
        }],
        Quota: [{
          "name": "Quota",
          "placeholder": "Enter Quota",
          "iNote": ""
        }],
        AdmissionChallanDetails: [{
          "name": "Admission Challan Details",
          "placeholder": "Enter Admission Challan Details",
          "iNote": ""
        }],
        ChallanDate: [{
          "name": "Challan Date",
          "placeholder": "Select Challan Date",
          "iNote": ""
        }],
        Link: [{
          "name": "Link",
          "placeholder": "Link",
          "iNote": ""
        }],
        MultipleFlag: [{
          "name": "Multiple Flag ",
          "placeholder": "Enter Multiple Flag ",
          "iNote": ""
        }],
        PrintCharacter: [{
          "name": "Print Character, ",
          "placeholder": "Enter Print Character, ",
          "iNote": ""
        }],
        OrdinanceMarkRange: [{
          "name": "Ordinance Mark Range ",
          "placeholder": "Enter Ordinance Mark Range ",
          "iNote": ""
        }],
        OrdinanceMarks: [{
          "name": "Ordinance Marks",
          "placeholder": "Enter Ordinance Marks",
          "iNote": ""
        }],
        UnitsPerStudent: [{
          "name": "Units Per Student",
          "placeholder": "Enter Units Per Student",
          "iNote": ""
        }],
        StakeholderMobileNoEmailIdSepeartebyComma: [{
          "name": "Stakeholder Mobile No./Email Id [Separated by Comma]",
          "placeholder": "Stakeholder Mobile No./Email Id",
          "iNote": ""
        }],
        DateOfDeclaration: [{
          "name": "Date Of Declaration",
          "placeholder": "Select Date Of Declaration",
          "iNote": ""
        }],
        MajorSubjectFirst: [{
          "name": "Major Subject First",
          "placeholder": "Enter Major Subject First",
          "iNote": ""
        }],
        MajorSubjectSecond: [{
          "name": "Major Subject Second",
          "placeholder": "Enter Major Subject Second",
          "iNote": ""
        }],
        OnlinePaymentDate: [{
          "name": "Online Payment Date",
          "placeholder": "Select Online Payment Date",
          "iNote": ""
        }],
        BankName: [{
          "name": "Bank Name",
          "placeholder": "Enter Bank Name",
          "iNote": ""
        }],
        BankCity: [{
          "name": "Bank City",
          "placeholder": "Enter Bank City",
          "iNote": ""
        }],
        FacultyWiseProgramList: [{
          "name": "Faculty Wise Program List",
          "placeholder": "Faculty Wise Program List",
          "iNote": ""
        }],
        Cheque: [{
          "name": "Cheque",
          "placeholder": "Enter Cheque Details",
          "iNote": ""
        }],
        MigrationCertificate: [{
          "name": "Migration Certificate",
          "placeholder": "Enter Migration Certificate",
          "iNote": ""
        }],
        SFC: [{
          "name": "SFC",
          "placeholder": "Enter SFC",
          "iNote": ""
        }],
        SFTransferCertificateC: [{
          "name": "Transfer Certificate",
          "placeholder": "Enter Transfer Certificate",
          "iNote": ""
        }],
        GRCLType: [{
          "name": "GRCL Type",
          "placeholder": "Enter GRCL Type",
          "iNote": ""
        }],
        AdmissionCategoryWeightage: [{
          "name": "Admission Category Weightage",
          "placeholder": "Enter Admission Category Weightage",
          "iNote": ""
        }],
        Eligibility: [{
          "name": "Eligibility",
          "placeholder": "Enter Eligibility",
          "iNote": ""
        }],
        Winter: [{
          "name": "Winter",
          "placeholder": "Enter Winter Exam Details",
          "iNote": ""
        }],
        Summer: [{
          "name": "Summer",
          "placeholder": "Enter Summer Exam Details",
          "iNote": ""
        }],
        ExemptionCategoryPercentage: [{
          "name": "Exemption Category Percentage",
          "placeholder": "Enter Exemption Category Percentage",
          "iNote": ""
        }],
        Level: [{
          "name": "Level",
          "placeholder": "Enter Level",
          "iNote": ""
        }],
        ByGrandTotalAndSpecializationMarks: "By Grand Total And Specialization Marks",
        BySpecializationAndGrandTotalMarks: "By Specialization And Grand Total Marks",
        //ByGrandTotalAndSpecializationMarks:[{
        //    "name": "By Grand Total And Specialization Marks,",
        //    "placeholder": "",
        //    "iNote": ""
        //}],
        //BySpecializationAndGrandTotalMarks: [{
        //    "name": "By Specialization And Grand Total Marks",
        //    "placeholder": "",
        //    "iNote": ""
        //}],
        ExaminerPhoto: [{
          "name": "Faculty Photo",
          "placeholder": "Enter and Upload Faculty Photo",
          "iNote": ""
        }],
        Transgender: [{
          "name": "Transgender",
          "placeholder": "Enter Transgender",
          "iNote": ""
        }],
        AssociationWithOtherInstituteUniversity: [{
          "name": "Association With Other Institute/ University (Seperated By Comma)",
          "placeholder": "Enter Association With Other Institute/ University",
          "iNote": ""
        }],
        InMonths: [{
          "name": "In Months ",
          "placeholder": "In Months",
          "iNote": ""
        }],
        PercentagePerandabove: [{
          "name": "Percentage: (% and Above)",
          "placeholder": "Enter Percentage: (% and Above)",
          "iNote": ""
        }],
        MarksPer: [{
          "name": "Marks (%),",
          "placeholder": "Enter Marks in Percentage",
          "iNote": ""
        }],
        DateDeclarationApplicable: [{
          "name": "Date Declaration Applicable",
          "placeholder": "Select Date Declaration Applicable",
          "iNote": ""
        }],
        TypeName: [{
          "name": "Type Name",
          "placeholder": "Enter Type Name",
          "iNote": ""
        }],
        //UnCheckAll: [{
        //    "name": "UnCheck All ",
        //    "placeholder": "Enter UnCheck All",
        //    "iNote": ""
        //}],
        EducationQualifying: [{
          "name": "Qualifying Education",
          "placeholder": "Enter Qualifying Education",
          "iNote": ""
        }],
        MeritGenerateBy: [{
          "name": "Generate By Merit",
          "placeholder": "Enter Generate By Merit",
          "iNote": ""
        }],
        HallTicketPrinted: [{
          "name": "Hall Ticket Printed",
          "placeholder": "Hall Ticket Printed",
          "iNote": ""
        }],
        HallTicketNotPrinted: [{
          "name": "Hall Ticket Not Printed",
          "placeholder": "Hall Ticket Not Printed",
          "iNote": ""
        }],
        YearlyCombineTwoSemesterCalculation: [{
          "name": "Yearly Combine Two Semester Calculation",
          "placeholder": "Enter Yearly Combine Two Semester Calculation",
          "iNote": ""
        }],
        YearlyTotalAsIndividualHeadOfPassing: [{
          "name": "Yearly Total As Individual Head Of Passing",
          "placeholder": "Enter Yearly Total As Individual Head Of Passing",
          "iNote": ""
        }],
        YearlyTotalConsiderForATKT: [{
          "name": "Yearly Total Consider For ATKT",
          "placeholder": "Enter Yearly Total Consider For ATKT",
          "iNote": ""
        }],
        YearlyTotalPass: [{
          "name": "Yearly Total Pass",
          "placeholder": "Enter Yearly Total Pass",
          "iNote": ""
        }],
        DeanGraceApplicable: [{
          "name": "Dean Grace Applicable ",
          "placeholder": "Enter Dean Grace Applicable",
          "iNote": ""
        }],
        FailHeadType: [{
          "name": "Fail Head Type,",
          "placeholder": "Enter Fail Head Type",
          "iNote": ""
        }],
        ProgramTotalPassHead: [{
          "name": "Program Total Pass Head ",
          "placeholder": "Enter Program Total Pass Head",
          "iNote": ""
        }],
        ATKTHeadType: [{
          "name": "ATKT Head Type,",
          "placeholder": "Enter ATKT Head Type",
          "iNote": ""
        }],
        ATKTCourseNumber: [{
          "name": "ATKT Course Number,",
          "placeholder": "Enter ATKT Course Number",
          "iNote": ""
        }],
        ProgramTotalATKT: [{
          "name": "Program Total ATKT,",
          "placeholder": "Enter Program Total ATKT",
          "iNote": ""
        }],
        EligibleForNextSemester: [{
          "name": "Eligible For Next Semester",
          "placeholder": "Enter Eligible For Next Semester",
          "iNote": ""
        }],
        EvaluationNo: [{
          "name": "Evaluation No.,",
          "placeholder": "Enter Evaluation No.",
          "iNote": ""
        }],
        EvaluationType: [{
          "name": "Evaluation Type",
          "placeholder": "Enter Evaluation Type",
          "iNote": ""
        }],
        DifferenceEvaluationPercent: [{
          "name": "Difference Evaluation Percent,",
          "placeholder": "Enter Difference Evaluation Percent",
          "iNote": ""
        }],
        ExemptionApplicable: [{
          "name": "Exemption Applicable ",
          "placeholder": "Enter Exemption Applicable",
          "iNote": ""
        }],
        YearlyApplicable: [{
          "name": "Yearly Applicable, ",
          "placeholder": "Enter Yearly Applicable",
          "iNote": ""
        }],
        YearlyAggregateResult: [{
          "name": "Yearly Aggregate Result,",
          "placeholder": "Enter Yearly Aggregate Result",
          "iNote": ""
        }],
        YearlyTotalPassPer: [{
          "name": "Yearly Total Pass Per,",
          "placeholder": "Enter Yearly Total Pass Per",
          "iNote": ""
        }],
        Valid: [{
          "name": "Valid,",
          "placeholder": "Enter Valid",
          "iNote": ""
        }],
        YearlyTotalHeadATKT: [{
          "name": "Yearly Total Head ATKT ",
          "placeholder": "Enter Yearly Total Head ATKT",
          "iNote": ""
        }],
        Batch: [{
          "name": "Batch",
          "placeholder": "Enter Batch",
          "iNote": ""
        }],
        AttendEligibility: [{
          "name": "Attendance for Eligibility ",
          "placeholder": "Enter Attendance for Eligibility",
          "iNote": ""
        }],
        PRNAsSeatNo: [{
          "name": "Reg. No As Seat No.,",
          "placeholder": "Enter Reg. No As Seat No",
          "iNote": ""
        }],
        ExamAtCollege: [{
          "name": "Exam At College,",
          "placeholder": "Enter Exam At College",
          "iNote": ""
        }],
        CourseWisePartExamList: [{
          "name": "Program Wise Part/Exam List",
          "placeholder": "Enter Program Wise Part/Exam List",
          "iNote": ""
        }],
        For: [{
          "name": "For",
          "placeholder": "Enter For",
          "iNote": ""
        }],
        University: [{
          "name": "University",
          "placeholder": "Enter University",
          "iNote": ""
        }],
        EnvironmentalCourse: [{
          "name": "Environmental Course",
          "placeholder": "Enter Environmental Course",
          "iNote": ""
        }],
        Bilingual: [{
          "name": "Bilingual",
          "placeholder": "Enter Bilingual",
          "iNote": ""
        }],
        CodingApplicable: [{
          "name": "Coding Applicable,",
          "placeholder": "Enter Coding Applicable,",
          "iNote": ""
        }],
        IncludeForClassCalculation: [{
          "name": "Include For Class Calculation,",
          "placeholder": "Enter Include For Class Calculation",
          "iNote": ""
        }],
        NotIncludeInPartTotal: [{
          "name": "Not Include In Part Total,",
          "placeholder": "Enter Not Include In Part Total",
          "iNote": ""
        }],
        EquivalentCourseName: [{
          "name": "Equivalent Course Name,",
          "placeholder": "Enter Equivalent Course Name",
          "iNote": ""
        }],
        CancelFromMonth: [{
          "name": "Cancel From Month,",
          "placeholder": "Enter Cancel From Month",
          "iNote": ""
        }],
        CancelFromYear: [{
          "name": "Cancel From Year",
          "placeholder": "Enter Cancel From Year",
          "iNote": ""
        }],
        ApplicableForExternalStudents: [{
          "name": "Applicable For External Students,",
          "placeholder": "Enter Applicable For External Students",
          "iNote": ""
        }],
        CommonCourseName: [{
          "name": "Common Course Name,",
          "placeholder": "Enter Common Course Name",
          "iNote": ""
        }],
        IncludeInPricipalSubMeritList: [{
          "name": "Include In Principal Sub Merit List,",
          "placeholder": "Enter Include In Principal Sub Merit List",
          "iNote": ""
        }],
        ExamFormCollegeMIS: [{
          "name": "Exam Form College MIS",
          "placeholder": "Enter Exam Form College MIS",
          "iNote": ""
        }],
        ExamFormStudentMIS: [{
          "name": "Exam Form Student MIS",
          "placeholder": "Enter Exam Form Student MIS",
          "iNote": ""
        }],
        StudentDetail: [{
          "name": "Student Detail",
          "placeholder": "Enter Student Detail",
          "iNote": ""
        }],
        ExamFormFeeCollegeMIS: [{
          "name": "Exam Form Fees College MIS",
          "placeholder": "Enter Exam Form Fees College MIS",
          "iNote": ""
        }],
        ExamFormFeeStudentMIS: [{
          "name": "Exam Form Fees Student MIS",
          "placeholder": "Enter Exam Form Fees Student MIS",
          "iNote": ""
        }],
        MaterialBillDetail: [{
          "name": "Material Bill Detail",
          "placeholder": "Enter Material Bill Detail",
          "iNote": ""
        }],
        ExamChallanDetails: [{
          "name": "Exam Challan Details",
          "placeholder": "Enter Exam Challan Details",
          "iNote": ""
        }],
        TransactionID: [{
          "name": "Transaction ID",
          "placeholder": "Enter Transaction ID",
          "iNote": ""
        }],
        TimeTablePrepare: [{
          "name": "Time Table Prepare",
          "placeholder": "Select Time Table Prepare",
          "iNote": ""
        }],
        InstanceWiseMarksheet: [{
          "name": "Instance Wise Marksheet",
          "placeholder": "Enter Instance Wise Marksheet",
          "iNote": ""
        }],
        RequestName: [{
          "name": "Request Name",
          "placeholder": "Enter Request Name",
          "iNote": ""
        }],
        TotalRequests: [{
          "name": "Total Requests",
          "placeholder": "Enter Total Requests",
          "iNote": ""
        }],
        AdditionalQuantity: [{
          "name": "Additional Quantity",
          "placeholder": "Enter Additional Quantity",
          "iNote": ""
        }],
        ClassYearly: [{
          "name": "Class Yearly, ",
          "placeholder": "Enter Class Yearly",
          "iNote": ""
        }],
        AttemptNotApplicableorFirstAttempt: [{
          "name": "Attempt Not Applicable or 1st Attempt",
          "placeholder": "Enter Attempt Not Applicable or 1st Attempt",
          "iNote": ""
        }],
        SecondAttempt: [{
          "name": "2nd Attempt",
          "placeholder": "Enter 2nd Attempt",
          "iNote": ""
        }],
        ThirdAttempt: [{
          "name": "3rd Attempt ",
          "placeholder": "Enter 3rd Attempt",
          "iNote": ""
        }],
        SyllabusShortName: [{
          "name": "Syllabus Short Name",
          "placeholder": "Enter Syllabus Short Name",
          "iNote": ""
        }],
        AppliedtoGroup: [{
          "name": "Applied To Group ",
          "placeholder": "Enter Applied To Group",
          "iNote": ""
        }],
        AppliedtoCourse: [{
          "name": "Applied To Course ",
          "placeholder": "Enter Applied To Course",
          "iNote": ""
        }],
        AllStudents: [{
          "name": "All Students",
          "placeholder": "Enter All Students",
          "iNote": ""
        }],
        NewStudents: [{
          "name": "New Students",
          "placeholder": "Enter New Students",
          "iNote": ""
        }],
        ByApplicationNo: [{
          "name": "By Application No.",
          "placeholder": "Enter By Application No.",
          "iNote": ""
        }],
        NewMarks: [{
          "name": "New Marks",
          "placeholder": "Enter New Marks",
          "iNote": ""
        }],
        FileName: [{
          "name": "File Name",
          "placeholder": "Enter File Name",
          "iNote": ""
        }],
        Action: [{
          "name": "Action",
          "placeholder": "Enter Action",
          "iNote": ""
        }],
        NoofPassCategories: [{
          "name": "No. of Pass Categories ",
          "placeholder": "Enter No. of Pass Categories",
          "iNote": ""
        }],
        CompulsoryOptional: [{
          "name": "Compulsory/Optional ",
          "placeholder": "Enter Compulsory/Optional",
          "iNote": ""
        }],
        IssueQuantity: [{
          "name": "Issued Quantity",
          "placeholder": "Enter Issued Quantity",
          "iNote": ""
        }],
        LorryNo: [{
          "name": "Lorry No. ",
          "placeholder": "Enter Lorry No.",
          "iNote": ""
        }],
        ReceivedQuantity: [{
          "name": "Received Quantity ",
          "placeholder": "Enter Received Quantity",
          "iNote": ""
        }],
        OpeningBalance: [{
          "name": "Opening Balance ",
          "placeholder": "Enter Opening Balance",
          "iNote": ""
        }],
        ScalingDown: [{
          "name": "Scaling Down",
          "placeholder": "Enter Scaling Down",
          "iNote": ""
        }],
        ScalingUp: [{
          "name": "Scaling Up",
          "placeholder": "Enter Scaling Up",
          "iNote": ""
        }],
        Level1: [{
          "name": "Level 1",
          "placeholder": "Enter Level 1",
          "iNote": ""
        }],
        Level2: [{
          "name": "Level 2 ",
          "placeholder": "Enter Level 2",
          "iNote": ""
        }],
        Level3: [{
          "name": "Level 3",
          "placeholder": "Enter Level 3",
          "iNote": ""
        }],
        Enter: [{
          "name": "Enter",
          "placeholder": "Enter",
          "iNote": ""
        }],
        ViewCertificate: [{
          "name": "View Certificate ",
          "placeholder": "View Certificate",
          "iNote": ""
        }],
        UploadedDocument: [{
          "name": "Uploaded Document",
          "placeholder": "Uploaded Document",
          "iNote": ""
        }],
        ForwardtoNextLevelApprovalTo: [{
          "name": "Forward To Next Level Approval To ",
          "placeholder": "Enter Forward To Next Level Approval To",
          "iNote": ""
        }],
        NextLevelApprovalGroup: [{
          "name": "Next Level Approval Group ",
          "placeholder": "Enter Next Level Approval Group",
          "iNote": ""
        }],
        Title: [{
          "name": "Title",
          "placeholder": "Enter Title",
          "iNote": ""
        }],
        Discipline: [{
          "name": "Discipline",
          "placeholder": "Enter Discipline",
          "iNote": ""
        }],
        PHDDiscipline: [{
          "name": "PHD Discipline",
          "placeholder": "Enter PHD Discipline",
          "iNote": ""
        }],
        RequestDetails: [{
          "name": "Request Details",
          "placeholder": "Enter Request Details",
          "iNote": ""
        }],
        SrNoTo: [{
          "name": "Sr.No.To",
          "placeholder": "Enter Sr.No.To",
          "iNote": ""
        }],
        AcceptRejectatLevel1: [{
          "name": "Accept/Reject at Level 1",
          "placeholder": "Enter Accept/Reject at Level 1",
          "iNote": ""
        }],
        AcceptRejectatLevel3: [{
          "name": "Accept/Reject at Level 3",
          "placeholder": "Enter Accept/Reject at Level 3",
          "iNote": ""
        }],
        AcceptRejectatLevel2: [{
          "name": "Accept/Reject at Level 2",
          "placeholder": "Enter Accept/Reject at Level 2",
          "iNote": ""
        }],
        CourseMarksrquirement: [{
          "name": "Course Marks Requirement,",
          "placeholder": "Enter Course Marks Requirement",
          "iNote": ""
        }],
        Home: [{
          "name": "Home",
          "placeholder": "Home",
          "iNote": ""
        }],
        ReadyAll: [{
          "name": "Ready All",
          "placeholder": "Enter Ready All",
          "iNote": ""
        }],
        DispatchDate: [{
          "name": "Dispatch Date",
          "placeholder": "Select Dispatch Date",
          "iNote": ""
        }],
        Dispatch: [{
          "name": "Dispatch",
          "placeholder": "Enter Dispatch",
          "iNote": ""
        }],
        DispatchAll: [{
          "name": "Dispatch All",
          "placeholder": "Enter Dispatch All",
          "iNote": ""
        }],
        RecommendedFlag: [{
          "name": "Recommended Flag",
          "placeholder": "Enter Recommended Flag",
          "iNote": ""
        }],
        IamPayingCashChequeDD: [{
          "name": "I am Paying Cash/Cheque/DD",
          "placeholder": "Enter Payment Mode",
          "iNote": ""
        }],
        ResultQueryChallanDetails: [{
          "name": "Result Query Challan Details",
          "placeholder": "Enter Result Query Challan Details",
          "iNote": ""
        }],
        PreparedBatchDetails: [{
          "name": "Prepared Batch Details",
          "placeholder": "Enter Batch Details",
          "iNote": ""
        }],
        BatchNo: [{
          "name": "Batch No. ",
          "placeholder": "Enter Batch No.",
          "iNote": ""
        }],
        StudentDetailsForBatchPreperation: [{
          "name": "Student Details For Batch Preparation, ",
          "placeholder": "Enter Student Details For Batch Preparation",
          "iNote": ""
        }],
        DisplayCalamitiesMaster: [{
          "name": "Display Calamities Master",
          "placeholder": "Enter Display Calamities Master",
          "iNote": ""
        }],
        SelectSpecializationtodeletefromselectedProgram: [{
          "name": "Select Specialization to Delete From Selected Program",
          "placeholder": "Select Specialization to Delete From Selected Program",
          "iNote": ""
        }],
        FinalPrint: [{
          "name": "Final Print",
          "placeholder": "Enter Final Print",
          "iNote": ""
        }],
        ForGodown: [{
          "name": "For Godown",
          "placeholder": "Enter For Godown",
          "iNote": ""
        }],
        Subject: [{
          "name": "Course",
          "placeholder": "Enter Course",
          "iNote": ""
        }],
        SubjectPaper: [{
          "name": "Subject Paper",
          "placeholder": "Enter Subject Paper",
          "iNote": ""
        }],
        Subjectwiseexamcenterstudentcountforexaminstance: [{
          "name": "Subject wise Exam Center Student Count for Exam Instance",
          "placeholder": "Subject wise Exam Center Student Count for Exam Instance",
          "iNote": ""
        }],
        Collegewiseexamcentercountforexaminstance: [{
          "name": "College wise Exam Center Count for Exam Instance",
          "placeholder": "College wise Exam Center Count for Exam Instance",
          "iNote": ""
        }],
        ExamCenterwiseMIS: [{
          "name": "Exam Center wise MIS",
          "placeholder": "Exam Center wise MIS",
          "iNote": ""
        }],
        ExamCenterStudentMIS: [{
          "name": "Exam Center Student MIS",
          "placeholder": "Exam Center Student MIS",
          "iNote": ""
        }],
        CenterwiseCourseDetail: [{
          "name": "Center wise Course Detail ",
          "placeholder": "Center wise Course Detail",
          "iNote": ""
        }],
        Class: [{
          "name": "Class",
          "placeholder": "Enter Class",
          "iNote": ""
        }],
        DefineScheduleDateWise: [{
          "name": "Define Schedule Date Wise",
          "placeholder": "Define Schedule Date Wise",
          "iNote": ""
        }],
        ScheduleApplicableProgramWise: [{
          "name": "Schedule Applicable Program Wise",
          "placeholder": "Enter Schedule Applicable Program Wise",
          "iNote": ""
        }],
        Notification: [{
          "name": "Notification",
          "placeholder": "Enter Notification",
          "iNote": ""
        }],
        Languages: [{
          "name": "Languages",
          "placeholder": "Enter Languages",
          "iNote": ""
        }],
        Admin: [{
          "name": "Admin",
          "placeholder": "Enter Admin",
          "iNote": ""
        }],
        MyProfile: [{
          "name": "My Profile",
          "placeholder": "Enter My Profile",
          "iNote": ""
        }],
        Logout: [{
          "name": "Logout",
          "placeholder": "Enter Logout",
          "iNote": ""
        }],
        SeperateBox: [{
          "name": "Seperate Box",
          "placeholder": "Enter Seperate Box",
          "iNote": ""
        }],
        Authority: [{
          "name": "Authority",
          "placeholder": "Enter Authority",
          "iNote": ""
        }],
        ExamInstanceMonth: [{
          "name": "Exam Month",
          "placeholder": "Enter Exam Month",
          "iNote": ""
        }],
        DuplicateStatementOfMarks: [{
          "name": "Duplicate Statement Of Marks",
          "placeholder": "Enter Duplicate Statement Of Marks",
          "iNote": ""
        }],
        NameCorrection: [{
          "name": "Name Correction",
          "placeholder": "Enter Name Correction",
          "iNote": ""
        }],
        CollegeToMigrate: [{
          "name": "College To Migrate",
          "placeholder": "Enter College To Migrate",
          "iNote": ""
        }],
        UniversityToMigrate: [{
          "name": "University To Migrate",
          "placeholder": "Enter University To Migrate",
          "iNote": ""
        }],
        NewSubject: [{
          "name": "New Subject",
          "placeholder": "Enter New Subject",
          "iNote": ""
        }],
        OldSubject: [{
          "name": "Old Subject",
          "placeholder": "Enter Old Subject",
          "iNote": ""
        }],
        CourseCorrection: [{
          "name": " Course Correction ",
          "placeholder": "Enter Course Correction",
          "iNote": ""
        }],
        CollegeWiseCourseList: [{
          "name": "School Wise Course List",
          "placeholder": "Enter School Wise Course List",
          "iNote": ""
        }],
        UniversityWebURL: [{
          "name": "University Web URL ",
          "placeholder": "Enter University Web URL",
          "iNote": ""
        }],
        ApplicationDate: [{
          "name": "Application Date",
          "placeholder": "Select Application Date",
          "iNote": ""
        }],
        CurrentSpecialization: [{
          "name": "Current Specialization",
          "placeholder": "Enter Current Specialization",
          "iNote": ""
        }],
        TransferSpecialization: [{
          "name": "Transfer Specialization",
          "placeholder": "Enter Transfer Specialization",
          "iNote": ""
        }],
        OldCollegeCodeAndName: [{
          "name": "Old School Code And Name",
          "placeholder": "Enter Old School Code And Name",
          "iNote": ""
        }],
        NewCollegeCodeAndName: [{
          "name": "New College Code And Name",
          "placeholder": "Enter New College Code And Name",
          "iNote": ""
        }],
        CollegeCodeAndName: [{
          "name": "School Code And Name",
          "placeholder": "Enter School Code And Name",
          "iNote": ""
        }],
        CenterCodeAndName: [{
          "name": "Center Code And Name",
          "placeholder": "Enter Center Code And Name",
          "iNote": ""
        }],
        TransferCenterCodeAndName: [{
          "name": "Transfer Center Code And Name",
          "placeholder": "Enter Transfer Center Code And Name",
          "iNote": ""
        }],
        BonafideCertificate: [{
          "name": "Bonafide Certificate",
          "placeholder": "Enter Bonafide Certificate",
          "iNote": ""
        }],
        CharacterCertificate: [{
          "name": "Character Certificate",
          "placeholder": "Enter Character Certificate",
          "iNote": ""
        }],
        ProvisionalMarksheet: [{
          "name": "Provisional Marksheet",
          "placeholder": "Enter Provisional Marksheet",
          "iNote": ""
        }],
        SpecializationChange: [{
          "name": "Specialization Change",
          "placeholder": "Enter Specialization Change",
          "iNote": ""
        }],
        CenterChange: [{
          "name": "Center Change",
          "placeholder": "Enter Center Change",
          "iNote": ""
        }],
        NotApplicable: "Not Applicable",
        //NotApplicable: [{
        //    "name": "Not Applicable",
        //    "placeholder": "Enter Not Applicable",
        //    "iNote": ""
        //}],
        ReturnQuantity: [{
          "name": "Return Quantity",
          "placeholder": "Enter Return Quantity",
          "iNote": ""
        }],
        ResultDetail: [{
          "name": "Result Detail",
          "placeholder": "Enter Result Detail",
          "iNote": ""
        }],
        AuthorityLevelApproval: [{
          "name": "Authority Level Approval",
          "placeholder": "Enter Authority Level Approval",
          "iNote": ""
        }],
        FinalApprovalStatus: [{
          "name": "Approval Status",
          "placeholder": "Enter Approval Status",
          "iNote": ""
        }],
        FinalApproval: [{
          "name": "Final Approval ",
          "placeholder": "Enter Final Approval",
          "iNote": ""
        }],
        OldCollegeName: [{
          "name": "Old College Name",
          "placeholder": "Enter Old College Name",
          "iNote": ""
        }],
        NewCollegeName: [{
          "name": "New College Name",
          "placeholder": "Enter New College Name",
          "iNote": ""
        }],
        CollegeChange: [{
          "name": "College Change",
          "placeholder": "Enter College Change",
          "iNote": ""
        }],
        RankCertificate: [{
          "name": " Rank Certificate ",
          "placeholder": "Enter Rank Certificate",
          "iNote": ""
        }],
        Rank: [{
          "name": "Rank",
          "placeholder": "Enter Rank",
          "iNote": ""
        }],
        PunishmentType: [{
          "name": "Punishment Type",
          "placeholder": "Enter Punishment Type",
          "iNote": ""
        }],
        StudentRequestType: [{
          "name": "Student Request Type",
          "placeholder": "Enter Student Request Type",
          "iNote": ""
        }],
        GeneratePDF: "Generate PDF",
        GenerateReport: "Generate Report",
        GenerateTextFile: "Generate Text File",
        //GeneratePDF: [{
        //    "name": "Generate PDF",
        //    "placeholder": "Generate PDF",
        //    "iNote": ""
        //}],
        CategoryFeePercentage: [{
          "name": "Category Fee Percentage",
          "placeholder": "Enter Category Fee Percentage",
          "iNote": ""
        }],
        CoursewisestudentregistrationlistforAcademicYear: [{
          "name": "Coursewise student registration list for Academic Year",
          "placeholder": "Enter Coursewise student registration list for Academic Year",
          "iNote": ""
        }],
        PreferenceApplicableFlag: [{
          "name": "Preference Applicable Flag",
          "placeholder": "Enter Preference Applicable Flag",
          "iNote": ""
        }],
        NoOfPreference: [{
          "name": "No. Of Preference",
          "placeholder": "Enter No. Of Preference",
          "iNote": ""
        }],
        AllottmentList: [{
          "name": "Allotment List",
          "placeholder": "Enter Allotment List",
          "iNote": ""
        }],
        MeritList: [{
          "name": "Merit List",
          "placeholder": "Enter Merit List",
          "iNote": ""
        }],
        LoginTime: [{
          "name": "Login Time",
          "placeholder": "Login Time",
          "iNote": ""
        }],
        IsDateWiseRequied: [{
          "name": "Is Date Wise Required?",
          "placeholder": "Select Is Date Wise Required",
          "iNote": ""
        }],
        ExamActivity: [{
          "name": "Exam Activity",
          "placeholder": "Enter Exam Activity",
          "iNote": ""
        }],
        PrevoiusQualification: [{
          "name": "Previous Qualification",
          "placeholder": "Enter Previous Qualification",
          "iNote": ""
        }],
        Question: [{
          "name": "Question",
          "placeholder": "Enter Question",
          "iNote": ""
        }],
        QuestionNo: [{
          "name": "QuestionNo",
          "placeholder": "Enter Question No",
          "iNote": ""
        }],
        QuestionCode: [{
          "name": "Question Code",
          "placeholder": "Enter Question Code",
          "iNote": ""
        }],
        GroupType: [{
          "name": "Group Type",
          "placeholder": "Enter Group Type",
          "iNote": ""
        }],
        SlotName: [{
          "name": "Slot Name",
          "placeholder": "Enter Slot Name",
          "iNote": ""
        }],
        DivisionName: [{
          "name": "Division",
          "placeholder": "Enter Division Name",
          "iNote": ""
        }],
        FloorNo: [{
          "name": "Floor No.",
          "placeholder": "Enter Floor No.",
          "iNote": ""
        }],
        RoomNo: [{
          "name": "Room No.",
          "placeholder": "Enter Room No.",
          "iNote": ""
        }],
        Topic: [{
          "name": "Topic",
          "placeholder": "Enter Topic",
          "iNote": ""
        }],
        TopicNo: [{
          "name": "Topic No.",
          "placeholder": "Enter Topic No.",
          "iNote": ""
        }],
        TopicName: [{
          "name": "Topic Name",
          "placeholder": "Enter Topic Name",
          "iNote": ""
        }],
        NoOfLectures: [{
          "name": "No. Of Lectures",
          "placeholder": "Enter No. Of Lectures",
          "iNote": ""
        }],
        NoOfTutorials: [{
          "name": "No. Of Tutorials",
          "placeholder": "Enter No. Of Tutorials",
          "iNote": ""
        }],
        NoOfPracticals: [{
          "name": "No. Of Practicals",
          "placeholder": "Enter No. Of Practicals",
          "iNote": ""
        }],
        Term: [{
          "name": "Term",
          "placeholder": "Enter Term",
          "iNote": ""
        }],
        HolidayDescription: [{
          "name": "Holiday Description",
          "placeholder": "Enter Holiday Description",
          "iNote": ""
        }],
        QuestionLanguage: [{
          "name": "Question Language",
          "placeholder": "Enter Question Language",
          "iNote": ""
        }],
        QuestionType: [{
          "name": "Question Type",
          "placeholder": "Enter Question Type",
          "iNote": ""
        }],
        QuestionDifficultyLevel: [{
          "name": "Question Difficulty Level",
          "placeholder": "Enter Question Difficulty Level",
          "iNote": ""
        }],
        DifficultyLevel: [{
          "name": " Difficulty Level",
          "placeholder": "Enter Question Difficulty Level",
          "iNote": ""
        }],
        QuestionObjective: [{
          "name": "Question Objective",
          "placeholder": "Enter Question Objective",
          "iNote": ""
        }],
        SessionName: [{
          "name": "Session Name",
          "placeholder": "Enter Session Name",
          "iNote": ""
        }],
        SlotTimeInMinutes: [{
          "name": "Slot Time ( In Minutes)",
          "placeholder": "Enter Slot Time ( In Minutes)",
          "iNote": ""
        }],
        CurrentDivisionName: [{
          "name": "Current Division",
          "placeholder": "Enter Current Division",
          "iNote": ""
        }],
        SlotTime: [{
          "name": "Slot Time",
          "placeholder": "Enter Slot Time",
          "iNote": ""
        }],
        Heading: [{
          "name": "Heading",
          "placeholder": "Enter Heading",
          "iNote": ""
        }],
        Image: [{
          "name": "Image",
          "placeholder": "Image",
          "iNote": ""
        }],
        AttendanceDate: [{
          "name": "Attendance Date",
          "placeholder": "Select Attendance Date",
          "iNote": ""
        }],
        RollNo: [{
          "name": "Roll No",
          "placeholder": "Enter Roll No",
          "iNote": ""
        }],
        RecessApplicable: [{
          "name": "Recess Applicable",
          "placeholder": "Enter Recess Applicable",
          "iNote": ""
        }],
        QuestionTime: [{
          "name": "Question Time (In Minutes)",
          "placeholder": "Enter Question Time (In Minutes)",
          "iNote": ""
        }],
        Answer: [{
          "name": "Answer",
          "placeholder": "Enter Answer",
          "iNote": ""
        }],
        AnswerCount: [{
          "name": "Answer Count",
          "placeholder": "Enter Answer Count",
          "iNote": ""
        }],
        MultiChoiceFlag: [{
          "name": "Multiple Choice Applicable",
          "placeholder": "Enter Multiple Choice Applicable",
          "iNote": ""
        }],
        OrganizationBodyType: [{
          "name": "Organization Class",
          "placeholder": "Enter Organization Class",
          "iNote": ""
        }],
        OrganizationBody: [{
          "name": "Organization Name",
          "placeholder": "Enter Organization Name",
          "iNote": ""
        }],
        CompositorName: [{
          "name": "Compositor Name",
          "placeholder": "Enter Compositor Name",
          "iNote": ""
        }],
        ConferencePeriod: [{
          "name": "Conference Period (In Days)",
          "placeholder": "Enter Conference Period (In Days)",
          "iNote": ""
        }],
        Place: [{
          "name": "Place",
          "placeholder": "Enter Place",
          "iNote": ""
        }],
        Day: [{
          "name": "Day",
          "placeholder": "Enter Day",
          "iNote": ""
        }],
        RoomName: [{
          "name": "Room Name",
          "placeholder": "Enter Room Name",
          "iNote": ""
        }],
        PaperTitle: [{
          "name": "Paper Title",
          "placeholder": "Enter Paper Title",
          "iNote": ""
        }],
        LevelName: [{
          "name": "Level Name",
          "placeholder": "Enter Level Name",
          "iNote": ""
        }],
        RoleName: [{
          "name": "Role",
          "placeholder": "Enter Role",
          "iNote": ""
        }],
        BooksJournalsTitle: [{
          "name": "Book Title",
          "placeholder": "Enter Book Title",
          "iNote": ""
        }],
        PublisherName: [{
          "name": "Publisher Name",
          "placeholder": "Enter Publisher Name",
          "iNote": ""
        }],
        YearOfPublication: [{
          "name": "Year Of Publication",
          "placeholder": "Enter Year Of Publication",
          "iNote": ""
        }],
        ISSNPrint: [{
          "name": "ISSN",
          "placeholder": "Enter ISSN",
          "iNote": ""
        }],
        ISBNPrint: [{
          "name": "ISBN",
          "placeholder": "Enter ISBN",
          "iNote": ""
        }],

        PublishURL: [{
          "name": "Publish URL",
          "placeholder": "Enter Publish URL",
          "iNote": ""
        }],
        PublishVolume: [{
          "name": "Publish Volume",
          "placeholder": "Enter Publish Volume",
          "iNote": ""
        }],
        PublishCount: [{
          "name": "Publish Count",
          "placeholder": "Enter Publish Count",
          "iNote": ""
        }],
        PublishFrequency: [{
          "name": "Publish Frequency",
          "placeholder": "Enter Publish Frequency",
          "iNote": ""
        }],
        PublishDate: [{
          "name": "Publish Date",
          "placeholder": "Select Publish Date",
          "iNote": ""
        }],
        Published: [{
          "name": "Published",
          "placeholder": "Enter Published",
          "iNote": ""
        }],
        BooksPublished: [{
          "name": "Book",
          "placeholder": "Enter Book",
          "iNote": ""
        }],
        JournalsPublished: [{
          "name": "Journal",
          "placeholder": "Enter Journal",
          "iNote": ""
        }],
        CaseNoFrom: [{
          "name": "Case No From",
          "placeholder": "Enter Case No From",
          "iNote": ""
        }],
        CaseNoTo: [{
          "name": "Case No To",
          "placeholder": "Enter Case No To",
          "iNote": ""
        }],
        PublishFrequencyName: [{
          "name": "Publish Frequency Name",
          "placeholder": "Enter Publish Frequency Name",
          "iNote": ""
        }],
        NoofDays: [{
          "name": "No of Days",
          "placeholder": "Enter No of Days",
          "iNote": ""
        }],
        LeaveType: [{
          "name": "Leave Type",
          "placeholder": "Enter Leave Type",
          "iNote": ""
        }],
        LeaveRemark: [{
          "name": "Leave Remark",
          "placeholder": "Enter Leave Remark",
          "iNote": ""
        }],
        ApproveLetterNo: [{
          "name": "Leave Approve Letter No.",
          "placeholder": "Enter Approve Letter No.",
          "iNote": ""
        }],
        LeaveFromDate: [{
          "name": " From Date ",
          "placeholder": "Select Leave From Date ",

          "iNote": ""
        }],
        LeaveUpToDate: [{
          "name": " Up To Date ",
          "placeholder": "Select Up To Date",
          "iNote": ""
        }],
        FacultyName: [{
          "name": "Faculty Name",
          "placeholder": "Enter Faculty Name",
          "iNote": ""
        }],
        AssignmentName: [{
          "name": "Assignment Name",
          "placeholder": "Enter Assignment Name",
          "iNote": ""
        }],
        AssignmentMarks: [{
          "name": "Assignment Marks",
          "placeholder": "Enter Assignment Marks",
          "iNote": ""
        }],
        LastDateOfSubmission: [{
          "name": "Last Date Of Submission",
          "placeholder": "Select Last Date Of Submission",
          "iNote": ""
        }],
        TeacherName: [{
          "name": "Teacher Name",
          "placeholder": "Enter Teacher Name",
          "iNote": ""
        }],
        BuildingName: [{
          "name": "Building Name",
          "placeholder": "Enter Building Name",
          "iNote": ""
        }],
        TotalLeave: [{
          "name": "Total Leaves",
          "placeholder": "Enter Total Leaves",
          "iNote": ""
        }],
        TakenNoLeave: [{
          "name": "Taken Leaves",
          "placeholder": "Enter Taken Leaves",
          "iNote": ""
        }],
        Verification: [{
          "name": "Verification",
          "placeholder": "Enter Verification",
          "iNote": ""
        }],
        Photocopy: [{
          "name": "Photocopy",
          "placeholder": "Enter Photocopy",
          "iNote": ""
        }],
        Revaluation: [{
          "name": "Revaluation",
          "placeholder": "Enter Revaluation",
          "iNote": ""
        }],
        ReVerification: [{
          "name": "Re-Verification",
          "placeholder": "Enter Re-Verification",
          "iNote": ""
        }],
        ResultQueryDetail: [{
          "name": "Result Query Detail",
          "placeholder": "Enter Result Query Detail",
          "iNote": ""
        }],
        RecessTime: [{
          "name": "Recess Time",
          "placeholder": "Select Recess Time",
          "iNote": ""
        }],
        LeaveCategory: [{
          "name": "Leave Category",
          "placeholder": "Enter Leave Category",
          "iNote": ""
        }],
        WeeklyWorkLoad: [{
          "name": "Weekly Workload",
          "placeholder": "Enter Weekly Workload",
          "iNote": ""
        }],
        WeeklyOffDay: [{
          "name": "Weekly Off",
          "placeholder": "Enter Weekly Off",
          "iNote": ""
        }],
        WeaklyPracticleWorkLoad: [{
          "name": "Weekly Practical Work Load",
          "placeholder": "Enter Weekly Practical Work Load",
          "iNote": ""
        }],
        NoOfStudentsPracBatch: [{
          "name": "No Of Students Practical Batch",
          "placeholder": "Enter No Of Students Practical Batch",
          "iNote": ""
        }],
        SlotType: [{
          "name": "Slot Type",
          "placeholder": "Enter Slot Type",
          "iNote": ""
        }],
        PracticalApplicable: [{
          "name": "Practical Applicable",
          "placeholder": "Enter Practical Applicable",
          "iNote": ""
        }],
        InitialName: [{
          "name": "Initial Name",
          "placeholder": "Enter Initial Name",
          "iNote": ""
        }],
        Initials: [{
          "name": "Initials",
          "placeholder": "Enter Initials",
          "iNote": ""
        }],
        WeaklyWorkLoadTh: [{
          "name": "Weekly Work Load Theory",
          "placeholder": "Enter Weekly Work Load Theory",
          "iNote": ""
        }],
        WeaklyWorkLoadPr: [{
          "name": "Weekly Work Load Practical",
          "placeholder": "Enter Weekly Work Load Practical",
          "iNote": ""
        }],
        BatchCapacity: [{
          "name": "Batch Capacity",
          "placeholder": "Enter Batch Capacity",
          "iNote": ""
        }],
        BatchCaDebarredMonthUptopacity: [{
          "name": "Debarred Month Upto",
          "placeholder": "Enter Debarred Month Upto",
          "iNote": ""
        }],
        DebarredYearUpto: [{
          "name": "Debarred Year Upto",
          "placeholder": "Enter Debarred Year Upto",
          "iNote": ""
        }],
        RetirementDate: [{
          "name": "Retirement Date",
          "placeholder": "Select Retirement Date",
          "iNote": ""
        }],
        TotalFaculty: [{
          "name": "Total Faculty",
          "placeholder": "Enter Total Faculty",
          "iNote": ""
        }],
        AttendanceStatus: [{
          "name": "Attendance Status",
          "placeholder": "Enter Attendance Status",
          "iNote": ""
        }],
        StudentsPerBatch: [{
          "name": "Students Per Batch",
          "placeholder": "Enter Students Per Batch",
          "iNote": ""
        }],
        CurrentBatchNo: [{
          "name": "Current Batch No",
          "placeholder": "Enter Current Batch No",
          "iNote": ""
        }],
        StudentBatchType: [{
          "name": "Student Batch Type",
          "placeholder": "Enter Student Batch Type",
          "iNote": ""
        }],
        BatchNoStartFrom: [{
          "name": "Batch No Start From",
          "placeholder": "Enter Batch No Start From",
          "iNote": ""
        }],
        New: [{
          "name": "New",
          "placeholder": "New",
          "iNote": ""
        }],
        ApplyForHostel: [{
          "name": "Apply For Hostel",
          "placeholder": "Enter Apply For Hostel",
          "iNote": ""
        }],
        HostelName: [{
          "name": "Apply Hostel Name",
          "placeholder": "Enter Hostel Name",
          "iNote": ""
        }],
        MessApplicable: [{
          "name": "Mess Applicable",
          "placeholder": "Enter Mess Applicable",
          "iNote": ""
        }],
        WardenNo: [{
          "name": "Warden No.",
          "placeholder": "Enter Warden No.",
          "iNote": ""
        }],
        NoOfFloors: [{
          "name": "No. Of Floors",
          "placeholder": "Enter No. Of Floors",
          "iNote": ""
        }],
        NoOfRooms: [{
          "name": "No. Of Rooms",
          "placeholder": "Enter No. Of Rooms",
          "iNote": ""
        }],
        NoOfStudyHall: [{
          "name": "No. Of Study Hall",
          "placeholder": "Enter No. Of Study Hall",
          "iNote": ""
        }],
        MaxNoOfStudentAccommodate: [{
          "name": "Max. No. Of Student Accommodate",
          "placeholder": "Enter Max. No. Of Student Accommodate",
          "iNote": ""
        }],
        WardenName: [{
          "name": "Warden Name",
          "placeholder": "Enter Warden Name",
          "iNote": ""
        }],
        QuestionFormat: [{
          "name": "Question Format",
          "placeholder": "Enter Question Format",
          "iNote": ""
        }],
        HostelRoomFacilityType: [{
          "name": "Hostel Room Facility Type",
          "placeholder": "Enter Hostel Room Facility Type",
          "iNote": ""
        }],
        CharagbleFlag: [{
          "name": "Chargeable",
          "placeholder": "Enter Chargeable",
          "iNote": ""
        }],
        EducationalLevel: [{
          "name": "Educational Level",
          "placeholder": "Enter Educational Level",
          "iNote": ""
        }],
        MessType: [{
          "name": "Mess Type",
          "placeholder": "Enter Mess Type",
          "iNote": ""
        }],
        HostelType: [{
          "name": "Hostel Type",
          "placeholder": "Enter Hostel Type",
          "iNote": ""
        }],
        Facilities: [{
          "name": "Facilities",
          "placeholder": "Enter Facilities",
          "iNote": ""
        }],
        HostelDetails: [{
          "name": "Hostel Details",
          "placeholder": "Enter Hostel Details",
          "iNote": ""
        }],
        RoomFacilities: [{
          "name": "Room Facilities",
          "placeholder": "Enter Room Facilities",
          "iNote": ""
        }],
        PerviousPer: [{
          "name": "Previous %",
          "placeholder": "Enter Previous Percentage",
          "iNote": ""
        }],
        RoomTypeName: [{
          "name": "Room Type",
          "placeholder": "Enter Room Type",
          "iNote": ""
        }],
        PaperSetTypeFlag: [{
          "name": "Paper Set Type",
          "placeholder": "Enter Paper Set Type",
          "iNote": ""
        }],
        HostelFees: [{
          "name": "Hostel Fees",
          "placeholder": "Enter Hostel Fees",
          "iNote": ""
        }],
        TotalFees: [{
          "name": "Total Fees",
          "placeholder": "Enter Total Fees",
          "iNote": ""
        }],
        HostelOtherFees: [{
          "name": "Hostel Other Fees",
          "placeholder": "Enter Hostel Other Fees",
          "iNote": ""
        }],
        PaperTimeMin: [{
          "name": "Paper Time (In Min)",
          "placeholder": "Enter Paper Time (In Min)",
          "iNote": ""
        }],
        RoomType: [{
          "name": "Room Type",
          "placeholder": "Enter Room Type",
          "iNote": ""
        }],
        NoOfBed: [{
          "name": "No. Of Bed",
          "placeholder": "Enter No. Of Bed",
          "iNote": ""
        }],
        NoOfExtraBed: [{
          "name": "No. Of Extra Bed",
          "placeholder": "Enter No. Of Extra Bed",
          "iNote": ""
        }],
        // RoomFacilities: [{
        //   "name": "Room Facilities",
        //   "placeholder": "Enter Room Facilities",
        //   "iNote": ""
        // }],
        InstallmentApplicable: [{
          "name": "Instalment Applicable",
          "placeholder": "Enter Instalment Applicable",
          "iNote": ""
        }],
        NoOfQuestions: [{
          "name": "No. Of Questions",
          "placeholder": "Enter No. Of Questions",
          "iNote": ""
        }],
        MaxNoOfQuestions: [{
          "name": "Maximum No. Of Questions",
          "placeholder": "Enter Maximum No. Of Questions",
          "iNote": ""
        }],
        NoOfQuestionsTobeAttempted: [{
          "name": " No.Of Questions To be Attempted",
          "placeholder": "Enter No.Of Questions To be Attempted",
          "iNote": ""
        }],
        ViewFeesChart: "ViewFeesChart",
        //    [{
        //    "name": "View Fees Chart",
        //    "placeholder": "View Fees Chart",
        //    "iNote": ""
        //}],
        FeesHead: [{
          "name": "Fees Head",
          "placeholder": "Enter Fees Head",
          "iNote": ""
        }],
        FemaleFeesPer: [{
          "name": "Female Fees %",
          "placeholder": "Enter Female Fees Percentage",
          "iNote": ""
        }],
        PhysicalDisabilityPer: [{
          "name": "Physical Disability %",
          "placeholder": "Enter Physical Disability Percentage",
          "iNote": ""
        }],
        ReservationCategoryPer: [{
          "name": "Reservation Category %",
          "placeholder": "Enter Reservation Category Percentage",
          "iNote": ""
        }],
        FeesChart: [{
          "name": "Fees Chart",
          "placeholder": "Enter Fees Chart",
          "iNote": ""
        }],
        AvailableRooms: [{
          "name": "Available Rooms",
          "placeholder": "Enter Available Rooms",
          "iNote": ""
        }],
        HostelRoomType: [{
          "name": "Hostel Room Type",
          "placeholder": "Enter Hostel Room Type",
          "iNote": ""
        }],
        HostelRoomFacilities: [{
          "name": "Hostel Room Facilities",
          "placeholder": "Enter Hostel Room Facilities",
          "iNote": ""
        }],
        NoOfInstallment: [{
          "name": "No Of Instalment",
          "placeholder": "Enter No Of Instalment",
          "iNote": ""
        }],
        PaybleAmount: [{
          "name": "Payable Amount",
          "placeholder": "Enter Payable Amount",
          "iNote": ""
        }],
        SetName: [{
          "name": "Paper Set Name",
          "placeholder": "Enter Set Name",
          "iNote": ""
        }],
        BedNo: [{
          "name": "Bed No.",
          "placeholder": "Enter Bed No.",
          "iNote": ""
        }],
        PaidFees: [{
          "name": "Paid Fees",
          "placeholder": "Enter Paid Fees",
          "iNote": ""
        }],
        PendingFees: [{
          "name": "Pending Fees",
          "placeholder": "Enter Pending Fees",
          "iNote": ""
        }],
        Calculate: "Calculate",
        //Calculate: [{
        //    "name": "Calculate",
        //    "placeholder": "Enter Calculate",
        //    "iNote": ""
        //}],
        GetNoOfDays: "GetNoOfDays",
        //    [{
        //    "name": "Get No of Days",
        //    "placeholder": "Enter Get No of Days",
        //    "iNote": ""
        //}],
        BasicFees: [{
          "name": "Basic Fees",
          "placeholder": "Enter Basic Fees",
          "iNote": ""
        }],
        ConsetionForFemaleStudentPer: [{
          "name": "Concession  For Female Student %",
          "placeholder": "Enter Concession  For Female Student Percentage",
          "iNote": ""
        }],
        ConsetionForPhysicalDisabilityStudentPer: [{
          "name": "Concession  For Physical Disability Student %",
          "placeholder": "Enter Concession  For Physical Disability Student Percentage",
          "iNote": ""
        }],
        ConsetionForReservationCategoryStudentPe: [{
          "name": "Concession  For Reservation Category Student %",
          "placeholder": "Enter Concession  For Reservation Category Student Percentage",
          "iNote": ""
        }],
        AvailableBeds: [{
          "name": "Available Beds",
          "placeholder": "Enter Available Beds",
          "iNote": ""
        }],
        HalfDayLeaveApplicable: [{
          "name": "Half Day Leave Applicable",
          "placeholder": "Enter Half Day Leave Applicable",
          "iNote": ""
        }],
        InstallmentName: [{
          "name": "Instalment No.",
          "placeholder": "Enter Instalment No.",
          "iNote": ""
        }],
        Allocated: [{
          "name": "Allocated",
          "placeholder": "Enter Allocated",
          "iNote": ""
        }],
        NotAllocated: [{
          "name": "Not Allocated",
          "placeholder": "Enter Not Allocated",
          "iNote": ""
        }],

        RemainedCapacity: [{
          "name": "Remained Capacity",
          "placeholder": "Enter Remained Capacity",
          "iNote": ""
        }],
        LateFeeApplicable: [{
          "name": "Late Fee Applicable",
          "placeholder": "Enter Late Fee Applicable",
          "iNote": ""
        }],
        ScholarshipCategory: [{
          "name": "Scholarship Category",
          "placeholder": "Enter Scholarship Category",
          "iNote": ""
        }],
        FamilyIncome: [{
          "name": "Family Income",
          "placeholder": "Enter Family Income",
          "iNote": ""
        }],
        NoOfMembersInTheFamily: [{
          "name": "No. Of Members In The Family",
          "placeholder": "Enter No. Of Members In The Family",
          "iNote": ""
        }],
        LocationType: [{
          "name": "Location Type",
          "placeholder": "Enter Location Type",
          "iNote": ""
        }],
        DisabilityType: [{
          "name": "Disability Type",
          "placeholder": "Enter Disability Type",
          "iNote": ""
        }],
        PercentageofDisability: [{
          "name": "Percentage of Disability",
          "placeholder": "Enter Percentage of Disability",
          "iNote": ""
        }],
        FatherIsAlive: [{
          "name": "Father Is Alive",
          "placeholder": "Enter Father Is Alive",
          "iNote": ""
        }],
        MotherIsAlive: [{
          "name": "Mother Is Alive",
          "placeholder": "Enter Mother Is Alive",
          "iNote": ""
        }],
        ApplicantIsEldestInTheFamily: [{
          "name": "Applicant is Eldest in The Family",
          "placeholder": "Enter Applicant is Eldest in The Family",
          "iNote": ""
        }],
        FamilyIsDependentOnApplicant: [{
          "name": "Family is Dependent On Applicant",
          "placeholder": "Enter Family is Dependent On Applicant",
          "iNote": ""
        }],
        ApplicantIsStudyingInNightCollege: [{
          "name": "Applicant is Studying in Night College",
          "placeholder": "Enter Applicant is Studying in Night College",
          "iNote": ""
        }],
        AppliedforAnyOtherStateorNationalScholarship: [{
          "name": "Applied for any other State or National Scholarship",
          "placeholder": "Enter Applied for any other State or National Scholarship",
          "iNote": ""
        }],
        IfyesNameofthescholarship: [{
          "name": "If yes, Name of the Scholarship",
          "placeholder": "Enter Name of the Scholarship",
          "iNote": ""
        }],
        LastyearqualifiedExamDetails: [{
          "name": "Last Year Exam Details",
          "placeholder": "Enter Last year Exam Details",
          "iNote": ""
        }],
        CurrentProgramDetails: [{
          "name": "Current Program Details",
          "placeholder": "Enter Current Program Details",
          "iNote": ""
        }],
        PreviousProgramPRN: [{
          "name": "Previous Program Reg. No (If any)",
          "placeholder": "Enter Previous Program Reg. No (If any)",
          "iNote": ""
        }],
        BankDetails: [{
          "name": "Bank Details",
          "placeholder": "Enter Bank Details",
          "iNote": ""
        }],
        BankBranchName: [{
          "name": "Bank Branch Name",
          "placeholder": "Enter Bank Branch Name",
          "iNote": ""
        }],
        AccountNo: [{
          "name": "Account No.",
          "placeholder": "Enter Account No.",
          "iNote": ""
        }],
        BankAccountType: [{
          "name": "Bank Account Type.",
          "placeholder": "Enter Account Type.",
          "iNote": ""
        }],
        BankCreditStatus: [{
          "name": "Bank Credit Status.",
          "placeholder": "Enter Credit Status.",
          "iNote": ""
        }],
        IFSCCode: [{
          "name": "IFSC Code",
          "placeholder": "Enter IFSC Code",
          "iNote": ""
        }],
        MICRCode: [{
          "name": "MICR Code",
          "placeholder": "Enter MICR Code",
          "iNote": ""
        }],
        VoterID: [{
          "name": "Voter ID",
          "placeholder": "Enter Voter ID",
          "iNote": ""
        }],
        SportsApplicable: [{
          "name": "Sports Applicable",
          "placeholder": "Enter Sports Applicable",
          "iNote": ""
        }],
        SportName: [{
          "name": "Sport Name",
          "placeholder": "Enter Sport Name",
          "iNote": ""
        }],
        SportDate: [{
          "name": "Sport Date",
          "placeholder": "Select Sport Date",
          "iNote": ""
        }],
        PlaceName: [{
          "name": "Place Name",
          "placeholder": "Enter Place Name",
          "iNote": ""
        }],
        PerformanceType: [{
          "name": "Performance Type",
          "placeholder": "Enter Performance Type",
          "iNote": ""
        }],
        // Level: [{
        //   "name": "Level",
        //   "placeholder": "Enter Level",
        //   "iNote": ""
        // }],
        // Rank: [{
        //   "name": "Rank",
        //   "placeholder": "Enter Rank",
        //   "iNote": ""
        // }],
        HSC: [{
          "name": "HSC",
          "placeholder": "Enter HSC",
          "iNote": ""
        }],
        Diploma: [{
          "name": "Diploma",
          "placeholder": "Enter Diploma",
          "iNote": ""
        }],
        SubmittedDate: [{
          "name": "Submitted Date",
          "placeholder": "Select Submitted Date",
          "iNote": ""
        }],
        Yes: "Yes",
        //Yes: [{
        //    "name": "Yes",
        //    "placeholder": "Yes",
        //    "iNote": ""
        //}],
        No: "No",
        //No: [{
        //    "name": "No",
        //    "placeholder": "No",
        //    "iNote": ""
        //}],
        OK: "OK",
        //OK: [{
        //    "name": "OK",
        //    "placeholder": "OK",
        //    "iNote": ""
        //}],
        Duration: [{
          "name": "Duration",
          "placeholder": "Enter Duration",
          "iNote": ""
        }],
        ContinuationPeriod: [{
          "name": "Continuation Period",
          "placeholder": "Enter Continuation Period",
          "iNote": ""
        }],
        //Amount: [{
        //    "name": "Amount",
        //    "placeholder": "Enter Amount",
        //    "iNote": ""
        //}],
        MultipleScholarshipApplicable: [{
          "name": "Multiple Scholarship Applicable",
          "placeholder": "Enter Multiple Scholarship Applicable",
          "iNote": ""
        }],
        AdoptionCount: [{
          "name": "Adoption Count",
          "placeholder": "Enter Adoption Count",
          "iNote": ""
        }],
        ContactPersonName: [{
          "name": "Contact Person Name",
          "placeholder": "Enter Contact Person Name",
          "iNote": ""
        }],
        CompanyURL: [{
          "name": "Company URL",
          "placeholder": "Enter Company URL",
          "iNote": ""
        }],
        CurrentEmployeeStrength: [{
          "name": "Employee Strength",
          "placeholder": "Enter Employee Strength",
          "iNote": ""
        }],
        CompanyType: [{
          "name": "Company Type",
          "placeholder": "Enter Company Type",
          "iNote": ""
        }],
        EstablishmentYear: [{
          "name": "Establishment Year",
          "placeholder": "Enter Establishment Year",
          "iNote": ""
        }],
        RegistrationNo: [{
          "name": "Registration No.",
          "placeholder": "Enter Registration No.",
          "iNote": ""
        }],
        // for placement registration
        TentativeJoining: [{
          "name": "Joining Period (In Months)",
          "placeholder": "Enter Tentative Joining Period",
          "iNote": ""
        }],
        LastDateOfApplication: [{
          "name": "Last Date Of Application",
          "placeholder": "Select Last Date Of Application",
          "iNote": ""
        }],
        IsInternshipJob: [{
          "name": "Is Internship Job ?",
          "placeholder": "",
          "iNote": ""
        }],
        PreviousExamMarks: [{
          "name": "Prev. Exam Marks (%)",
          "placeholder": "Enter Previous Exam Marks",
          "iNote": ""
        }],
        MinFinalClassGrade: [{
          "name": "Min. Final Class Grade",
          "placeholder": "Enter Min. Final Class Grade",
          "iNote": ""
        }],
        PassedFirstAttemptOnly: [{
          "name": "Passed First Attempt Only ?",
          "placeholder": "",
          "iNote": ""
        }],
        JoiningIfSelected: [{
          "name": "100 % Joining If Selected ?",
          "placeholder": "",
          "iNote": ""
        }],
        // PreviousExamCGPA: [{
        //   "name": "Prev. Exam CGPA ",
        //   "placeholder": "Enter Previous Exam Marks",
        //   "iNote": ""
        // }],
        FinalExamCGPA: [{
          "name": "Final Exam CGPA ",
          "placeholder": "Enter Final Exam Marks",
          "iNote": ""
        }],
        MinRange: [{
          "name": "Min Range",
          "placeholder": "Min Range",
          "iNote": ""
        }],
        MaxRange: [{
          "name": "Max Range",
          "placeholder": "Max Range",
          "iNote": ""
        }],

        IsSemPart: [{
          "name": "Program Applicable",
          "placeholder": "Select Program Applicable",
          "iNote": ""
        }],

        MinAggregate: [{
          "name": "Min Aggr. Marks (%)",
          "placeholder": "Enter Aggregate Marks",
          "iNote": ""
        }],
        AptitudeTentativeDate: [{
          "name": "Aptitude Date",
          "placeholder": "Select Aptitude Tentative Date",
          "iNote": ""
        }],
        HRInterviewTentativeDate: [{
          "name": "HRInterview Date",
          "placeholder": "Select HRInterview Tentative Date",
          "iNote": ""
        }],
        TechnicalInterviewTentativeDate: [{
          "name": "Technical Interview Date",
          "placeholder": "Select Technical Tentative Date",
          "iNote": ""
        }],
        GroupDiscussionTentativeDate: [{
          "name": "Group Discussion Date",
          "placeholder": "Select Group Discussion Tentative Date",
          "iNote": ""
        }],

        CINNo: [{
          "name": "CIN No.",
          "placeholder": "Enter CIN No.",
          "iNote": ""
        }],

        AboutCompany: [{
          "name": "About Company ",
          "placeholder": "Enter About Company",
          "iNote": ""
        }],
        CompanyName: [{
          "name": "Company Name",
          "placeholder": "Enter Company Name",
          "iNote": ""
        }],
        CityName: [{
          "name": "City Name",
          "placeholder": "Enter City Name",
          "iNote": ""
        }],
        DesignationName: [{
          "name": "Designation Name",
          "placeholder": "Enter Designation Name",
          "iNote": ""
        }],
        JobLocation: [{
          "name": "Job Location",
          "placeholder": "Enter Job Location",
          "iNote": ""
        }],
        NoofPosts: [{
          "name": "No of Posts",
          "placeholder": "Enter No of Posts",
          "iNote": ""
        }],
        RequiredSkillSet: [{
          "name": "Required Skill Set",
          "placeholder": "Enter Required Skill Set",
          "iNote": ""
        }],
        SalaryOffered: [{
          "name": "Annual Salary Offered",
          "placeholder": "Enter Salary Offered",
          "iNote": ""
        }],
        NoOfYearsBond: [{
          "name": "No of Years Bond (In Months)",
          "placeholder": "Enter No of Years Bond (In Months)",
          "iNote": ""
        }],
        HiringPurpose: [{
          "name": "Hiring Purpose",
          "placeholder": "Enter Hiring Purpose",
          "iNote": ""
        }],
        HiringType: [{
          "name": "Hiring Type",
          "placeholder": "Enter Hiring Type",
          "iNote": ""
        }],
        GroupDiscussion: [{
          "name": "Group Discussion",
          "placeholder": "Enter Group Discussion",
          "iNote": ""
        }],
        ApptitudeTest: [{
          "name": "Aptitude Test",
          "placeholder": "Enter Aptitude Test",
          "iNote": ""
        }],
        StudentSelectionTestType: [{
          "name": "Test Type",
          "placeholder": "Select Test Type",
          "iNote": ""
        }],
        Interview: [{
          "name": "Interview",
          "placeholder": "Enter Interview",
          "iNote": ""
        }],
        ContactPerson: [{
          "name": "Contact Person",
          "placeholder": "Enter Contact Person Name",
          "iNote": ""
        }],
        MinimumQualification: [{
          "name": "Minimum Qualification",
          "placeholder": "Enter Minimum Qualification",
          "iNote": ""
        }],
        MinimumClassGrade: [{
          "name": "Minimum Class Grade",
          "placeholder": "Enter Minimum Class Grade",
          "iNote": ""
        }],
        CaptureFirstAttemptOnly: [{
          "name": "Capture First Attempt Only",
          "placeholder": "Enter Capture First Attempt Only",
          "iNote": ""
        }],
        MaximumMarksForAptitude: [{
          "name": "Aptitude Maximum Marks ",
          "placeholder": "Enter Aptitude Maximum Marks",
          "iNote": ""
        }],
        PANNO: [{
          "name": "PAN NO",
          "placeholder": "Enter PAN NO",
          "iNote": ""
        }],
        GSTNO: [{
          "name": "GST NO",
          "placeholder": "Enter GST NO",
          "iNote": ""
        }],
        AllStudentApplicationFormPrint: [{
          "name": "All Student Application Form Print",
          "placeholder": "Enter All Student Application Form Print",
          "iNote": ""
        }],
        PrintAdoptedStudentList: [{
          "name": "Print Adopted Student List",
          "placeholder": "Enter Print Adopted Student List",
          "iNote": ""
        }],
        Department: [{
          "name": "Department",
          "placeholder": "Enter Department",
          "iNote": ""
        }],
        SquareFeetSize: [{
          "name": "Square Feet Size",
          "placeholder": "Enter Square Feet Size",
          "iNote": ""
        }],
        NoOfBenches: [{
          "name": "No. Of Benches",
          "placeholder": "Enter No. Of Benches",
          "iNote": ""
        }],
        CommitteeName: [{
          "name": "Committee Name",
          "placeholder": "Enter Committee Name",
          "iNote": ""
        }],
        CommitteeType: [{
          "name": "Committee Type",
          "placeholder": "Enter Committee Type",
          "iNote": ""
        }],
        MemberType: [{
          "name": "Member Type",
          "placeholder": "Enter Member Type",
          "iNote": ""
        }],
        Purpose: [{
          "name": "Purpose",
          "placeholder": "Enter Purpose",
          "iNote": ""
        }],
        CommitteeHead: [{
          "name": "Committee Head",
          "placeholder": "Enter Committee Head",
          "iNote": ""
        }],
        WorkDate: [{
          "name": "Task Date",
          "placeholder": "Select Task Date",
          "iNote": ""
        }],
        TeachingDetails: [{
          "name": "Teaching Details",
          "placeholder": "Enter Teaching Details",
          "iNote": ""
        }],
        TeachingActivityName: [{
          "name": "Faculty Activity Name",
          "placeholder": "Enter Faculty Activity Name",
          "iNote": ""
        }],
        TeachingActivityCode: [{
          "name": "Faculty Activity Code",
          "placeholder": "Enter Faculty Activity Code",
          "iNote": ""
        }],
        TeachingActivityDescription: [{
          "name": "Description",
          "placeholder": "Enter Description",
          "iNote": ""
        }],
        StudentPresentCount: [{
          "name": "Present Students",
          "placeholder": "Enter Present Students",
          "iNote": ""
        }],
        SubjectDetails: [{
          "name": "Details of Teaching/Remark",
          "placeholder": "Enter Details of Teaching/Remark",
          "iNote": ""
        }],
        DivisionShort: [{
          "name": "Div.",
          "placeholder": "Enter Division",
          "iNote": ""
        }],
        FromTime: [{
          "name": "From Time",
          "placeholder": "Select From Time",
          "iNote": ""
        }],
        ToTime: [{
          "name": "To Time",
          "placeholder": "Select To Time",
          "iNote": ""
        }],
        SlotDetails: [{
          "name": "Slot Details",
          "placeholder": "Enter Slot Details",
          "iNote": ""
        }],
        //AlertForSuccess: [{
        //    "name": "Submitted Successfully.",
        //    "placeholder": "Submitted Successfully.",
        //    "iNote": ""
        //}],
        //AlertForDelete: [{
        //    "name": "Deleted Successfully.",
        //    "placeholder": "Deleted Successfully.",
        //    "iNote": ""
        //}],
        //AlertForDataNotFound: [{
        //    "name": "There are no records.",
        //    "placeholder": "There are no records.",
        //    "iNote": ""
        //}],
        //AlertForApplied: [{
        //    "name": "Applied Successfully.",
        //    "placeholder": "Applied Successfully.",
        //    "iNote": ""
        //}],
        //NoteForListPageDoubleclick: [{
        //    "name": "Double click to select the record.",
        //    "placeholder": "Double click to select the record.",
        //    "iNote": ""
        //}],
        //NoteForListAddNew: [{
        //    "name": "Click on '+' Button to Add New record.",
        //    "placeholder": "Click on '+' Button to Add New record.",
        //    "iNote": ""
        //}],
        Photo: [{
          "name": "Photo",
          "placeholder": "Photo",
          "iNote": ""
        }],
        AwardSrNoFrom: [{
          "name": "Award Sr. No. From",
          "placeholder": "Enter Award Sr. No. From",
          "iNote": ""
        }],
        AwardSrNoTo: [{
          "name": "Award Sr. No. To",
          "placeholder": "Enter Award Sr. No. To",
          "iNote": ""
        }],
        SelectAll: [{
          "name": "Select All",
          "placeholder": "Select All",
          "iNote": ""
        }],
        PdfFileSize: [{
          "name": "File size must be less than 1 MB.",
          "placeholder": "File size must be less than 1 MB.",
          "iNote": ""
        }],
        PdfFileFormat: [{
          "name": "File should be in .pdf format.",
          "placeholder": "File should be in .pdf format.",
          "iNote": ""
        }],
        PdfFileToUpload: [{
          "name": "First Select file then upload",
          "placeholder": "First Select file then upload",
          "iNote": ""
        }],
        FeedbackCategory: [{
          "name": "Feedback Category",
          "placeholder": "Enter Feedback Category",
          "iNote": ""
        }],
        FeedbackBy: [{
          "name": "Feedback By",
          "placeholder": "Enter Feedback By",
          "iNote": ""
        }],
        NotificationList: [{
          "name": "Notification List",
          "placeholder": "Notification List",
          "iNote": ""
        }],
        EventList: [{
          "name": "Event List",
          "placeholder": "Event List",
          "iNote": ""
        }],
        CategoryName: [{
          "name": "Category Name",
          "placeholder": "Enter Category Name",
          "iNote": ""
        }],
        CollegeTypeForFacultyGroupOnly: [{
          "name": "College Type For Faculty Group Only",
          "placeholder": "Enter College Type For Faculty Group Only",
          "iNote": ""
        }],
        UniversityDistrictGeography: [{
          "name": "University District Geography",
          "placeholder": "Enter University District Geography",
          "iNote": ""
        }],
        AppointmentName: [{
          "name": "Appointment Name",
          "placeholder": "Enter Appointment Name",
          "iNote": ""
        }],
        AppointmentCode: [{
          "name": "Appointment Code",
          "placeholder": "Enter Appointment Code",
          "iNote": ""
        }],
        PlacementInformation: [{
          "name": "Placement Information",
          "placeholder": "Enter Placement Information",
          "iNote": ""
        }],
        SectionName: [{
          "name": "Section Name",
          "placeholder": "Enter Section Name",
          "iNote": ""
        }],
        MOUDT: [{
          "name": "MOUDT",
          "placeholder": "Select MOUDT",
          "iNote": ""
        }],
        MOUPeriod: [{
          "name": "MOU Period",
          "placeholder": "Enter MOU Period",
          "iNote": ""
        }],
        MOUType: [{
          "name": "MOU Type",
          "placeholder": "",
          "iNote": ""
        }],
        StartYear: [{
          "name": "Start Year",
          "placeholder": "Enter Start Year",
          "iNote": ""
        }],
        CarProgFunds: [{
          "name": "Career Program Fund Allocated",
          "placeholder": "Enter Career Program Fund Allocated",
          "iNote": ""
        }],
        CarPorgFundUTL: [{
          "name": "Career Program Fund Utilized",
          "placeholder": "Enter Career Program Fund Utilized",
          "iNote": ""
        }],
        CarProgObjectives: [{
          "name": "Career Program Objectives",
          "placeholder": "Enter Career Program Objectives",
          "iNote": ""
        }],
        CarProgCriteria: [{
          "name": "Career Program Criteria",
          "placeholder": "Enter Career Program Criteria",
          "iNote": ""
        }],
        CarprogSponsrer: [{
          "name": "Career Program Sponsrer",
          "placeholder": "Enter Career Program Sponsrer",
          "iNote": ""
        }],
        // SportName: [{
        //   "name": "Sport Name",
        //   "placeholder": "Enter Sport Name",
        //   "iNote": ""
        // }],
        BookType: [{
          "name": "Book Name",
          "placeholder": "Enter Book Name",
          "iNote": ""
        }],
        Studentht: [{
          "name": "Height",
          "placeholder": "Enter Student height",
          "iNote": ""
        }],
        Studentwt: [{
          "name": "Weight",
          "placeholder": "Enter Student Weight",
          "iNote": ""
        }],
        Studentchest: [{
          "name": "Chest",
          "placeholder": "Enter Student Chest",
          "iNote": ""
        }],
        TypingMotherTongueCertPath: [{
          "name": "Typing Certificate(MotherTongue)",
          "placeholder": "Select Typing Certificate(MotherTongue)",
          "iNote": ""
        }],
        TypingEnglish: [{
          "name": "English Typing",
          "placeholder": "Select English Typing",
          "iNote": ""
        }],
        TypingMotherTongueSpeed: [{
          "name": "Typing Speed",
          "placeholder": "Enter MotherTongue Typing Speed",
          "iNote": ""
        }],
        TypingEnglishSpeed: [{
          "name": "Typing Speed",
          "placeholder": "Enter English Typing Speed",
          "iNote": ""
        }],
        TypingEnglishCertPath: [{
          "name": "Typing Certificate(English)",
          "placeholder": "Select Typing Certificate(English)",
          "iNote": ""
        }],
        StenoSpeed: [{
          "name": "Typing Speed",
          "placeholder": "Enter Steno Typing Speed",
          "iNote": ""
        }],
        StenoCertPath: [{
          "name": "Typing Certificate(Steno)",
          "placeholder": "Select Typing Certificate(Steno)",
          "iNote": ""
        }],
        MSCITCertYear: [{
          "name": "MSCIT Year",
          "placeholder": "Enter MSCIT Year",
          "iNote": ""
        }],
        MSCITCertGrade: [{
          "name": "MSCIT Grade",
          "placeholder": "Enter MSCIT Grade",
          "iNote": ""
        }],
        MSCITCertPath: [{
          "name": "MSCIT Certificate",
          "placeholder": "Select MSCIT Certificate",
          "iNote": ""
        }],
        MedicalCertPath: [{
          "name": "Medical Certificate",
          "placeholder": "Select Medical Certificate",
          "iNote": ""
        }],
        PeriodOfExp: [{
          "name": "Period of Experience(In Months)",
          "placeholder": "Enter Period of Experience (In Months)",
          "iNote": ""
        }],
        QuestionDescription: [{
          "name": "Question Description",
          "placeholder": "Enter Question Description",
          "iNote": ""
        }],
        AnswerWeightage: [{
          "name": "Answer Weightage",
          "placeholder": "Enter Answer Weightage",
          "iNote": ""
        }],
        QuestionWeightage: [{
          "name": "Question Weightage",
          "placeholder": "Enter Question Weightage",
          "iNote": ""
        }],
        CourseCategoryFlag: [{
          "name": "Course Category Flag",
          "placeholder": "Select Course Category Flag ",
          "iNote": ""
        }],
        Online: [{
          "name": "Online",
          "placeholder": "",
          "iNote": ""
        }],
        Offline: [{
          "name": "Offline",
          "placeholder": "",
          "iNote": ""
        }],
        ExpeCertificate: [{
          "name": "Experience Certificate",
          "placeholder": "",
          "iNote": ""
        }],
        Documents: [{
          "name": "Documents",
          "placeholder": "",
          "iNote": ""
        }],
        MarkSheetType: [{
          "name": "Grade Sheet Type",
          "placeholder": "",
          "iNote": ""
        }],
        OthCourseName: [{
          "name": "Course Name",
          "placeholder": "Enter Course Name",
          "iNote": ""
        }],
        OthCourseAuthority: [{
          "name": "Course Authority",
          "placeholder": "Enter Course Authority ",
          "iNote": ""
        }],
        OthCourseYear: [{
          "name": "Passing Year",
          "placeholder": "Enter Passing Year ",
          "iNote": ""
        }],
        OthCourseGrade: [{
          "name": "Grade",
          "placeholder": "Enter Course Grade ",
          "iNote": ""
        }],
        OthCourseCert: [{
          "name": "Course Certificate",
          "placeholder": "Select Course Certificate ",
          "iNote": ""
        }],
        FacultyEducationDetails: [{
          "name": "Faculty Education Details",
          "placeholder": "",
          "iNote": ""
        }],
        CurrentLogin: [{
          "name": "Current Login",
          "placeholder": "",
          "iNote": ""
        }],
        OldLogin: [{
          "name": "Old Login",
          "placeholder": "",
          "iNote": ""
        }],
        ActivityDetail: [{
          "name": "Detail",
          "placeholder": "",
          "iNote": ""
        }],
        YearofAccredation: [{
          "name": "Year of Accreditation",
          "placeholder": " Enter Year of Accreditation",
          "iNote": ""
        }],
        DateOfAccredation: [{
          "name": "Date of Accreditation",
          "placeholder": " Select Date of Accreditation",
          "iNote": ""
        }],
        MemberCount: [{
          "name": "Member Count",
          "placeholder": " Enter Member Count",
          "iNote": ""
        }],
        FundingAgency: [{
          "name": "Funding Agency",
          "placeholder": "",
          "iNote": ""
        }],
        FundingAmount: [{
          "name": "Funding Amount",
          "placeholder": " Enter Funding Amount",
          "iNote": ""
        }],
        FundingYear: [{
          "name": "Funding Year",
          "placeholder": "Enter Funding Year ",
          "iNote": ""
        }],
        FundingDate: [{
          "name": "Funding Date",
          "placeholder": "Enter Funding Date ",
          "iNote": ""
        }],
        IQACPoint14: [{
          "name": "Whether the AQAR was Placed before Statutory body ?",
          "placeholder": "",
          "iNote": ""
        }],
        IQACPoint15: [{
          "name": "Whether NAAC/or any other accredited body(s) visited IQAC or interacted with it to asses the Functioning ?",
          "placeholder": "",
          "iNote": ""
        }],
        IQACPoint16: [{
          "name": "Whether Institution data submitted to AISHE ?",
          "placeholder": "",
          "iNote": ""
        }],
        IQACPoint17: [{
          "name": "Whether the AQAR was Placed before Statutory body ?",
          "placeholder": "",
          "iNote": ""
        }],
        BodyName: [{
          "name": "Body Name",
          "placeholder": " Enter Body Name",
          "iNote": ""
        }],
        DateofMeeting: [{
          "name": "Date of Meeting ",
          "placeholder": "",
          "iNote": ""
        }],
        AISHEYear: [{
          "name": "AISHE Year",
          "placeholder": "Enter AISHE Year",
          "iNote": ""
        }],
        Period: [{
          "name": "Period",
          "placeholder": "Enter Period",
          "iNote": ""
        }],

        TypingMotherTongue: [{
          "name": "MotherTongue Typing",
          "placeholder": "Select MotherTongue Typing",
          "iNote": ""
        }],
        TypingSteno: [{
          "name": "Steno Typing",
          "placeholder": "Select Steno Typing",
          "iNote": ""
        }],
        MSCIT: [{
          "name": "MSCIT",
          "placeholder": "Select MSCIT",
          "iNote": ""
        }],
        Medical: [{
          "name": "Medical Certficate",
          "placeholder": "Select Medical Certficate",
          "iNote": ""
        }],
        MarksGrade: [{
          "name": "Marks/Grade",
          "placeholder": "Enter Marks/Grade",
          "iNote": ""
        }],
        MeritType: [{
          "name": "Merit Type",
          "placeholder": "Select Merit Type",
          "iNote": ""
        }],
        SelectionType: [{
          "name": "Selection Type",
          "placeholder": "Select Selection Type",
          "iNote": ""
        }],
        PrvMarksGrade: [{
          "name": "Previous Marks/Grade",
          "placeholder": "Previous Marks/Grade",
          "iNote": ""
        }],
        IQACCoordinator: [{
          "name": "IQAC Coordinator Name",
          "placeholder": "Enter IQAC Coordinator Name",
          "iNote": ""
        }],
        ISChairman: [{
          "name": "Is Chairman",
          "placeholder": "",
          "iNote": ""
        }],
        ISCoordinator: [{
          "name": "Is Coordinator",
          "placeholder": "",
          "iNote": ""
        }],
        IQAC: [{
          "name": "IQAC",
          "placeholder": "",
          "iNote": ""
        }],
        IQACPeriod: [{
          "name": "IQAC Instance",
          "placeholder": "Select IQAC Instance",
          "iNote": ""
        }],
        Agency: [{
          "name": "Agency",
          "placeholder": " Enter Agency Name",
          "iNote": ""
        }],
        SchemeName: [{
          "name": "Scheme/Project Name",
          "placeholder": " Enter Scheme/Project Name",
          "iNote": ""
        }],
        ReferenceNo: [{
          "name": "Reference No",
          "placeholder": " Enter Reference No",
          "iNote": ""
        }],
        FundsFor: [{
          "name": "Funds For",
          "placeholder": "",
          "iNote": ""
        }],
        Yearofaward: [{
          "name": "Year of Award",
          "placeholder": " Enter Year of Award",
          "iNote": ""
        }],
        Dateofaward: [{
          "name": "Date of Award",
          "placeholder": " Enter Date of Award",
          "iNote": ""
        }],
        FundsInfoDoc: [{
          "name": "Funds Info Document",
          "placeholder": " Select Funds Info Document",
          "iNote": ""
        }],
        Durarion: [{
          "name": "Duration (In Months) ",
          "placeholder": " Enter Duration (In Months)",
          "iNote": ""
        }],
        Awardamount: [{
          "name": "Award Amount ",
          "placeholder": " Enter Award Amount",
          "iNote": ""
        }],
        MeetingAgenda: [{
          "name": "Meeting Agenda ",
          "placeholder": " Enter Meeting Agenda",
          "iNote": ""
        }],
        IQACMeetingProceeding: [{
          "name": "Meeting Proceeding ",
          "placeholder": " Enter Meeting Proceeding",
          "iNote": ""
        }],
        IQACMeetingActionTaken: [{
          "name": "Meeting Action Taken ",
          "placeholder": " Enter Meeting Action Taken",
          "iNote": ""
        }],
        MeetingUpdate: [{
          "name": "Meeting Update ",
          "placeholder": " Enter Meeting Update",
          "iNote": ""
        }],
        MeetingDecision: [{
          "name": "Meeting Decision",
          "placeholder": " Enter Meeting Decision",
          "iNote": ""
        }],
        MeetingUpdateDoc: [{
          "name": "Meeting Update Document",
          "placeholder": "",
          "iNote": ""
        }],
        MeetingDecisionDoc: [{
          "name": "Meeting Decision Document",
          "placeholder": "",
          "iNote": ""
        }],
        TopStudentCount: [{
          "name": "Top Student Count",
          "placeholder": "Enter Student Count",
          "iNote": ""
        }],
        Certificate: [{
          "name": "Certificate",
          "placeholder": "",
          "iNote": ""
        }],
        PlanOfAction: [{
          "name": "Plan of Action",
          "placeholder": " Enter Plan Of Action",
          "iNote": ""
        }],
        Outcome: [{
          "name": "Outcome",
          "placeholder": " Enter Outcome ",
          "iNote": ""
        }],
        IQACGrade: [{
          "name": "Grade",
          "placeholder": " Enter Grade Name ",
          "iNote": ""
        }],
        CourseProspectus: [{
          "name": "Program Prospectus",
          "placeholder": "",
          "iNote": ""
        }],
        CollegeProspectus: [{
          "name": "College Prospectus",
          "placeholder": "",
          "iNote": ""
        }],
        RoundNo: [{
          "name": "Round No",
          "placeholder": "Enter Round No",
          "iNote": ""
        }],
        CollegeProspectusFee: [{
          "name": "College Prospectus Fee",
          "placeholder": "Enter College Prospectus Fee",
          "iNote": ""
        }],
        CourseProspectusFee: [{
          "name": "Program Prospectus Fee",
          "placeholder": "Enter Course Prospectus Fee",
          "iNote": ""
        }],
        ProvisionalMeritList: [{
          "name": "Provisional Merit List",
          "placeholder": "",
          "iNote": ""
        }],
        ForMeritRound: [{
          "name": "For Merit Round",
          "placeholder": "",
          "iNote": ""
        }],
        ProspectusFee: [{
          "name": "Prospectus Fee",
          "placeholder": "",
          "iNote": ""
        }],
        MeritListDate: [{
          "name": "Merit List Date",
          "placeholder": "",
          "iNote": ""
        }],
        AdmissionStartDate: [{
          "name": "Admission Start Date",
          "placeholder": "",
          "iNote": ""
        }],
        AdmissionEndDate: [{
          "name": "Admission End Date",
          "placeholder": "",
          "iNote": ""
        }],
        ViewProspectus: [{
          "name": "View Prospectus",
          "placeholder": "",
          "iNote": ""
        }],
        MeritListType: [{
          "name": "Merit List Type",
          "placeholder": "",
          "iNote": ""
        }],
        ConfirmMeritList: [{
          "name": "Confirm Merit List",
          "placeholder": "",
          "iNote": ""
        }],
        Uploaded: [{
          "name": "Uploaded",
          "placeholder": "",
          "iNote": ""
        }],
        NewApplication: [{
          "name": "New Application",
          "placeholder": "",
          "iNote": ""
        }],
        NotRegForNextRound: [{
          "name": "Carry Forward Students Not Admitted",
          "placeholder": "",
          "iNote": ""
        }],
        ScheduleEntryStatus: [{
          "name": "Schedule Entrered",
          "placeholder": "",
          "iNote": ""
        }],
        ViewMeritList: [{
          "name": "View Merit List",
          "placeholder": "",
          "iNote": ""
        }],
        ExamInstruction: [{
          "name": "Exam Instruction",
          "placeholder": "",
          "iNote": ""
        }],
        PaperSetInstructions: [{
          "name": "Paper Set Instruction",
          "placeholder": "",
          "iNote": ""
        }],
        Instruction: [{
          "name": "Instruction's (English)",
          "placeholder": "",
          "iNote": ""
        }],
        InStructionInDevnagri: [{
          "name": "Instructions (Devnagri)",
          "placeholder": "",
          "iNote": ""
        }],
        InStructionFilledStatus: [{
          "name": "InStruction Filled Status",
          "placeholder": "",
          "iNote": ""
        }],
        CollegeApplied: [{
          "name": "School Applied",
          "placeholder": "",
          "iNote": ""
        }],
        ApplicationStartDate: [{
          "name": "Application Start Date",
          "placeholder": "",
          "iNote": ""
        }],
        ApplicationEndDate: [{
          "name": "Application End Date",
          "placeholder": "",
          "iNote": ""
        }],
        FormName: [{
          "name": "Form Name",
          "placeholder": "",
          "iNote": ""
        }],
        GeneratePaperSet: [{
          "name": "Generate Paper Set",
          "placeholder": "",
          "iNote": ""
        }],
        SetCode: [{
          "name": "Set Code",
          "placeholder": "",
          "iNote": ""
        }],
        PropectDetails: [{
          "name": "Propect Details",
          "placeholder": "",
          "iNote": ""
        }],
        ProspectInstruction: [{
          "name": "To Purchase Course Prospect, Please Select Courses.",
          "placeholder": "",
          "iNote": ""
        }],
        ProspectScheduleStartDate: [{
          "name": "Purchase Start dt.",
          "placeholder": "",
          "iNote": ""
        }],
        ProspectScheduleEndDate: [{
          "name": "Purchase End dt.",
          "placeholder": "",
          "iNote": ""
        }],
        ProspectusFees: [{
          "name": "Prospectus Fees",
          "placeholder": "",
          "iNote": ""
        }],
        Help: [{
          "name": "Help",
          "placeholder": "",
          "iNote": ""
        }],
        UploadDocument: [{
          "name": "Upload Document",
          "placeholder": "",
          "iNote": ""
        }],
        Latitude: [{
          "name": "Latitude",
          "placeholder": "Enter Latitude",
          "iNote": ""
        }],
        Longitude: [{
          "name": "Longitude",
          "placeholder": "Enter Longitude",
          "iNote": ""
        }],
        ViewUserManual: [{
          "name": "View User Manual",
          "placeholder": "",
          "iNote": ""
        }],
        GeneratePaperSetBCD: [{
          "name": "Generate Set B , C , D",
          "placeholder": "",
          "iNote": ""
        }],
        NoofSelectedQuetion: [{
          "name": "No.of Selected Quetions",
          "placeholder": "",
          "iNote": ""
        }],
        NotificationFor: [{
          "name": "Notification Type",
          "placeholder": "",
          "iNote": ""
        }],
        NotificationDate: [{
          "name": "Notification Date",
          "placeholder": "",
          "iNote": ""
        }],
        BlockLabCapacity: [{
          "name": "Block/Lab Capacity",
          "placeholder": "Enter Block/Lab Capacity",
          "iNote": ""
        }],
        BlockLabNo: [{
          "name": "No. Of Block/Lab",
          "placeholder": "Enter No. Of Block/Lab",
          "iNote": ""
        }],
        ModuleInstructions: [{
          "name": "Module Instructions",
          "placeholder": "Enter Module Instructions",
          "iNote": ""
        }],
        ViewNotificationDocument: [{
          "name": "View Notification Document",
          "placeholder": "",
          "iNote": ""
        }],
        ViewDocument: [{
          "name": "View Document",
          "placeholder": "",
          "iNote": ""
        }],
        IsNegativeMarking: [{
          "name": "Negative Marking",
          "placeholder": "",
          "iNote": ""
        }],
        NegativeMarkingPer: [{
          "name": "Negative Marking%",
          "placeholder": "",
          "iNote": ""
        }],
        ScoreDiplayToStudent: [{
          "name": "Score to display Student",
          "placeholder": "",
          "iNote": ""
        }],
        EmployeeType: [{
          "name": "Employee Type",
          "placeholder": "",
          "iNote": ""
        }],
        StaffType: [{
          "name": "Staff Type",
          "placeholder": "",
          "iNote": ""
        }],
        PhysicalDisabilityPercent: [{
          "name": "Physical Disability%",
          "placeholder": "Physical Disability%",
          "iNote": ""
        }],
        PrincipleSecretary: [{
          "name": "Principle/Secretary",
          "placeholder": "Principle/Secretary",
          "iNote": ""
        }],
        UserExpiryeDays: [{
          "name": "User Expirye Days",
          "placeholder": "User Expirye Days",
          "iNote": ""
        }],

        EmployeeNomination: [{
          "name": "Nomination",
          "placeholder": "Enter Nomination",
          "iNote": ""
        }],
        EmployeeName: [{
          "name": "Employee Name",
          "placeholder": "Enter Employee Name",
          "iNote": ""
        }],
        // PermanentAddress: [{
        //   "name": "Permanent Address",
        //   "placeholder": "Enter Permanent Address",
        //   "iNote": ""
        // }],
        PermnentCity: [{
          "name": "Permnent City",
          "placeholder": "Enter Permnent City",
          "iNote": ""
        }],
        PermnentCityPin: [{
          "name": "Permnent City Pin Code",
          "placeholder": "Enter Permnent City Pin Code",
          "iNote": ""
        }],
        LocalAddress: [{
          "name": "Local Address",
          "placeholder": "Enter Local Address",
          "iNote": ""
        }],
        LocalCity: [{
          "name": "Local City",
          "placeholder": "Enter Local City",
          "iNote": ""
        }],
        LocalCityPin: [{
          "name": "Local City Pin Code",
          "placeholder": "Enter Local City Pin Code",
          "iNote": ""
        }],

        EidNo: [{
          "name": "EID No.",
          "placeholder": "Enter EID No.",
          "iNote": ""
        }],
        UidNo: [{
          "name": "UID No.",
          "placeholder": "Enter UID No.",
          "iNote": ""
        }],
        UniqueidNo: [{
          "name": "Unique ID No.",
          "placeholder": "Enter Unique ID No.",
          "iNote": ""
        }],

        BiometricIdentificationNo: [{
          "name": "Biometric ID. No",
          "placeholder": "Enter Biometric ID. No",
          "iNote": ""
        }],
        DateofJoining: [{
          "name": "Date of Joining",
          "placeholder": "Enter Date of Joining",
          "iNote": ""
        }],
        TeachingNonTeaching: [{
          "name": "Teaching",
          "placeholder": "Enter Teaching",
          "iNote": ""
        }],
        ApprovalMode: [{
          "name": "Approval Mode",
          "placeholder": "Enter Approval Mode",
          "iNote": ""
        }],
        ApprovalNo: [{
          "name": "Approval No",
          "placeholder": "Enter Approval No",
          "iNote": ""
        }],
        ServiceBookNo: [{
          "name": "Service Book No.",
          "placeholder": "Enter Service Book No.",
          "iNote": ""
        }],
        RetirementAge: [{
          "name": "Retirement Age",
          "placeholder": "Enter Retirement Age",
          "iNote": ""
        }],
        // RetirementDate: [{
        //   "name": "Retirement Date",
        //   "placeholder": "Enter Retirement Date",
        //   "iNote": ""
        // }],
        EmployeePhoto: [{
          "name": "Employee Photo",
          "placeholder": "Enter Employee Photo",
          "iNote": ""
        }],
        EmployeeSignature: [{
          "name": "Employee Signature",
          "placeholder": "Enter Employee Signature",
          "iNote": ""
        }],
        RepeatAccountNo: [{
          "name": "Repeat Account No.",
          "placeholder": "Enter Repeat Account No.",
          "iNote": ""
        }],
        IsPrimary: [{
          "name": "Is Primary Department , Designation",
          "placeholder": "Enter Is Primary Department , Designation",
          "iNote": ""
        }],
        // Period: [{
        //   "name": "Period",
        //   "placeholder": "Enter Period",
        //   "iNote": ""
        // }],
        SevarthID: [{
          "name": "Sevarth No.",
          "placeholder": "Enter Sevarth No.",
          "iNote": ""
        }],
        EmployeeGrade: [{
          "name": "Employee Grade",
          "placeholder": "Enter Employee Grade",
          "iNote": ""
        }],
        CollegeOrganizationWebURL: [{
          // "name": "College/Organization WebURL",
          "name": "University WebURL",
          "placeholder": "",
          "iNote": ""
        }],
        CollegeOrganizationName: [{
          // "name": "College/Organization Name",
          "name": "University Name",
          "placeholder": "",
          "iNote": ""
        }],
        EffectMonth: [{
          "name": "Effect Month",
          "placeholder": "Enter Effect Month",
          "iNote": ""
        }],
        EffectYear: [{
          "name": "Effect Year",
          "placeholder": "Enter Effect Year",
          "iNote": ""
        }],
        EmployeeInformation: [{
          "name": "Personal Details",
          "placeholder": "Enter Personal Details",
          "iNote": ""
        }],
        EmployeeBankInformation: [{
          "name": "Bank",
          "placeholder": "Enter Bank",
          "iNote": ""
        }],
        EmployeeDesignation: [{
          "name": "Designation",
          "placeholder": "Enter Designation",
          "iNote": ""
        }],
        EmployeeDocumentDetails: [{
          "name": "Document",
          "placeholder": "Enter Document",
          "iNote": ""
        }],
        EmployeeEducationDetails: [{
          "name": "Educational",
          "placeholder": "Enter Educational",
          "iNote": ""
        }],
        GPFDCPFDetails: [{
          "name": "GPF_DCPF",
          "placeholder": "Enter GPF_DCPF",
          "iNote": ""
        }],
        // EmployeeNomination: [{
        //   "name": "Nomination",
        //   "placeholder": "Enter Nomination",
        //   "iNote": ""
        // }],
        Share: [{
          "name": "Share",
          "placeholder": "Enter Share",
          "iNote": ""
        }],
        Relation: [{
          "name": "Relation",
          "placeholder": "Enter Relation",
          "iNote": ""
        }],
        NomineeName: [{
          "name": "Nominee Name",
          "placeholder": "Enter Nominee Name",
          "iNote": ""
        }],
        NomineePhoto: [{
          "name": "Nominee Photo",
          "placeholder": "Enter Nominee Photo",
          "iNote": ""
        }],
        Nomination: [{
          "name": "Nomination",
          "placeholder": "Enter Nomination",
          "iNote": ""
        }],
        SubmitDate: [{
          "name": "Submit Date",
          "placeholder": "Enter Submit Date",
          "iNote": ""
        }],
        TypeNo: [{
          "name": "Type No.",
          "placeholder": "Enter Type No.",
          "iNote": ""
        }],
        Qualification: [{
          "name": "Qualification",
          "placeholder": "Enter Qualification",
          "iNote": ""
        }],
        InstituteorUniversity: [{
          "name": "Institute/University",
          "placeholder": "Enter Institute/University",
          "iNote": ""
        }],
        PrintEmployeeProfile: [{
          "name": "Print Employee Profile",
          "placeholder": "Enter Print Employee Profile",
          "iNote": ""
        }],
        FullName: [{
          "name": "Full Name",
          "placeholder": "Enter Full Name",
          "iNote": ""
        }],
        ServiceType: [{
          "name": "Service Type",
          "placeholder": "",
          "iNote": ""
        }],
        EducationalQualification: [{
          "name": "Educational Qualification",
          "placeholder": "Enter Educational Qualification",
          "iNote": ""
        }],
        DistanceIntakeCapacity: [{
          "name": "Distance Intake Capacity",
          "placeholder": "Enter Distance Intake Capacity",
          "iNote": ""
        }],
        ShalarthID: [{
          "name": "Shalarth ID",
          "placeholder": "Enter Shalarth ID",
          "iNote": ""
        }],
        UdiseNo: [{
          "name": "Udise No",
          "placeholder": "Enter Udise No",
          "iNote": ""
        }],
        UniverityCode: [{
          "name": "Univerity Code",
          "placeholder": "Enter Univerity Code",
          "iNote": ""
        }],
        AccrediationDetails: [{
          "name": "Accreditation Details",
          "placeholder": "Enter Accrediation Details",
          "iNote": ""
        }],
        Teaching: [{
          "name": "Teaching",
          "placeholder": "Enter Teaching",
          "iNote": ""
        }],
        NonTeaching: [{
          "name": "Non Teaching",
          "placeholder": "Enter Non Teaching",
          "iNote": ""
        }],
        Academic: [{
          "name": "Academic",
          "placeholder": "Enter Academic",
          "iNote": ""
        }],
        NonAcademic: [{
          "name": "Non Academic",
          "placeholder": "Enter Non Academic",
          "iNote": ""
        }],
        DepartmentType: [{
          "name": "Department Type",
          "placeholder": "Enter Department Type",
          "iNote": ""
        }],
        // InMonths: [{
        //   "name": "(In Months)",
        //   "placeholder": "",
        //   "iNote": ""
        // }],
        DocumentUploadNote: [{
          "name": "( Document File should be less than 5MB & must be in .pdf format )",
          "placeholder": "",
          "iNote": ""
        }],
        MemorandumPurpose: [{
          "name": "Memorandum Purpose",
          "placeholder": " Enter Memorandum Purpose",
          "iNote": ""
        }],
        MOUDate: [{
          "name": "MOU Date",
          "placeholder": "",
          "iNote": ""
        }],
        CompRegNo: [{
          "name": "Comp.Reg.No.",
          "placeholder": " Enter Comp.Reg.No.",
          "iNote": ""
        }],
        SeatNoType: [{
          "name": "Seat No. Type",
          "placeholder": "Enter Seat No. Type",
          "iNote": ""
        }],
        ConsumedLeaves: [{
          "name": "Consumed Leaves",
          "placeholder": "Enter Consumed Leaves",
          "iNote": ""
        }],
        MemberName: [{
          "name": "Member Name",
          "placeholder": "Enter MemberName",
          "iNote": ""
        }],
        Clear: [{
          "name": "Clear",
          "placeholder": "Clear",
          "iNote": ""
        }],
        PeriodInMonths: [{
          "name": "Period In Months",
          "placeholder": "Enter Period In Months",
          "iNote": ""
        }],
        LevelType: [{
          "name": "Level Type",
          "placeholder": "Select Level Type",
          "iNote": ""
        }],
        MemberAttendance: [{
          "name": "Member Attendance",
          "placeholder": "Select MemberAttendance",
          "iNote": ""
        }],
        PayCategoryName: [{
          "name": "Pay Category Name ",
          "placeholder": "Enter Pay Category Name",
          "iNote": ""
        }],
        FeesConcessionforReservationCategoryStudents: [{
          "name": "Fees Concession for Reservation Category Students",
          "placeholder": "",
          "iNote": ""
        }],
        FeesConcessionforPhysicalDisabilityStudents: [{
          "name": "Fees Concession for Physical Disability Students ",
          "placeholder": "",
          "iNote": ""
        }],
        IsitanInstallmentApplicable: [{
          "name": "Is it an Installment Applicable ?",
          "placeholder": "",
          "iNote": ""
        }],
        IsitaLateFeeAccount: [{
          "name": "Is it a Late Fee Account ?",
          "placeholder": "Enter Pay Category Name ",
          "iNote": ""
        }],
        // FeesHead: [{
        //   "name": "Fees Head",
        //   "placeholder": "Enter Fees Head Name",
        //   "iNote": ""
        // }],
        FeesCode: [{
          "name": "Fees Code",
          "placeholder": "Enter Fees Code ",
          "iNote": ""
        }],
        HobbyName: [{
          "name": "Hobby Name",
          "placeholder": "Enter Hobby Name ",
          "iNote": ""
        }],
        FeesPayCategoryName: [{
          "name": "Fees Paying Category",
          "placeholder": "Select Fees Paying Category ",
          "iNote": ""
        }],
        // AdmissionType: [{
        //   "name": "Admission Type",
        //   "placeholder": "",
        //   "iNote": ""
        // }],
        IntakeType: [{
          "name": "Intake Type",
          "placeholder": "",
          "iNote": ""
        }],
        PaymentCategory: [{
          "name": "Payment Category",
          "placeholder": "",
          "iNote": ""
        }],
        AnnualIncome: [{
          "name": "Annual Income",
          "placeholder": "Enter Annual Income",
          "iNote": ""
        }],
        TransactionDate: [{
          "name": "Transaction Date",
          "placeholder": "Transaction Date",
          "iNote": ""
        }],
        LateFeesApplied: [{
          "name": "Late Fees Applied For",
          "placeholder": "",
          "iNote": ""
        }],
        LateFeesHead: [{
          "name": "Late Fees Head",
          "placeholder": "",
          "iNote": ""
        }],
        InstallmentPeriod: [{
          "name": "Inst. Period(days)",
          "placeholder": "Enter Installment Period",
          "iNote": ""
        }],
        InstallmentDueDate: [{
          "name": "Due Date",
          "placeholder": "Select Due Date",
          "iNote": ""
        }],
        ModeofPayment: [{
          "name": "Mode of Payment",
          "placeholder": "",
          "iNote": ""
        }],
        SMSRemark: [{
          "name": "SMS Remark( Max Limit 150 Char) ",
          "placeholder": "Enter SMS Remark",
          "iNote": ""
        }],
        HomeCollege: [{
          "name": "Home School",
          "placeholder": "Enter Home School",
          "iNote": ""
        }],
        OtherCollege: [{
          "name": "Other School ",
          "placeholder": "Enter Other School",
          "iNote": ""
        }],
        Appoved: [{
          "name": "Approved",
          "placeholder": "Enter Approved Count",
          "iNote": ""
        }],
        // Pending: [{
        //   "name": "Pending",
        //   "placeholder": "Enter Pending",
        //   "iNote": ""
        // }],
        PrevExamMarksSheet: [{
          "name": "Last year/Semister Mark Sheet 1 ",
          "placeholder": "Select PrevExamMarksSheet",
          "iNote": ""
        }],
        PrevExamMarksSheet2: [{
          "name": "Last year/Semister Mark Sheet 2 ",
          "placeholder": "Select PrevExamMarksSheet2",
          "iNote": ""
        }],
        PrevAdmReceipt: [{
          "name": "Last Year Payment Receipt ",
          "placeholder": "Select PrevAdmReceipt",
          "iNote": ""
        }],
        ReceiptType: [{
          "name": "Receipt Type ",
          "placeholder": "",
          "iNote": ""
        }],
        RejectedRemark: [{
          "name": "Rejected Remark",
          "placeholder": "",
          "iNote": ""
        }],
        AllottmentMeritList: [{
          "name": "Allottment Merit List",
          "placeholder": "Enter Allottment Merit",
          "iNote": ""
        }],
        InstallmentAmount: [{
          "name": "Installment Amount",
          "placeholder": "Enter Installment Amount",
          "iNote": ""
        }],
        Summary: [{
          "name": "Summary",
          "placeholder": "Enter Summary",
          "iNote": ""
        }],
        Detail: [{
          "name": "Detail",
          "placeholder": "Enter Detail",
          "iNote": ""
        }],
        DateWise: [{
          "name": "Date Wise",
          "placeholder": "Enter Date Wise",
          "iNote": ""
        }],
        SchoolUdise: [{
          "name": "School Udise No",
          "placeholder": "Enter School Udise No",
          "iNote": ""
        }],
        StudentSaralID: [{
          "name": "Student Saral ID",
          "placeholder": "Enter Student Saral ID",
          "iNote": ""
        }],
        CancelType: [{
          "name": "Cancel Type",
          "placeholder": "Select Cancel Type",
          "iNote": ""
        }],
        Admitted: [{
          "name": "Admitted",
          "placeholder": "",
          "iNote": ""
        }],
        NotAdmitted: [{
          "name": "Not Admitted",
          "placeholder": "",
          "iNote": ""
        }],

        ExportToExcel: [{
          "name": "Export To Excel",
          "placeholder": "",
          "iNote": ""
        }],
        ReportDate: [{
          "name": "Report Date",
          "placeholder": "",
          "iNote": ""
        }],
        ReportTitle: [{
          "name": "Report Title",
          "placeholder": " Enter Report Title",
          "iNote": ""
        }],
        QuestionBord: [{
          "name": "Question Board",
          "placeholder": "",
          "iNote": ""
        }],
        ApproveReject: [{
          "name": "Approve / Reject",
          "placeholder": "",
          "iNote": ""
        }],
        ApproveRejectRemark: [{
          "name": "Approve / Reject Remark",
          "placeholder": "",
          "iNote": ""
        }],
        PaymentMode: [{
          "name": "Payment Mode",
          "placeholder": "",
          "iNote": ""
        }],
        FirstTermStartYear: [{
          "name": "First Term Start Year",
          "placeholder": "Enter Start Year",
          "iNote": ""
        }],
        FirstTermEndYear: [{
          "name": "First Term End Year",
          "placeholder": "Enter End Year",
          "iNote": ""
        }],
        FirstTermAttended: [{
          "name": "First Term Attended",
          "placeholder": "",
          "iNote": ""
        }],
        SecondTermStartYear: [{
          "name": "Second Term Start Year",
          "placeholder": "Second Start Year",
          "iNote": ""
        }],
        SecondTermEndYear: [{
          "name": "Second Term End Year",
          "placeholder": "Second End Year",
          "iNote": ""
        }],
        SecondTermAttended: [{
          "name": "Second Term Attended",
          "placeholder": "",
          "iNote": ""
        }],
        Examination: [{
          "name": "Examination",
          "placeholder": " Enter Examination Name",
          "iNote": ""
        }],
        YearOfExam: [{
          "name": "Year Of Exam",
          "placeholder": " Enter Year Of Exam",
          "iNote": ""
        }],
        Result: [{
          "name": "Result",
          "placeholder": " Enter Result",
          "iNote": ""
        }],
        ForwardedTo: [{
          "name": "Forwarded To",
          "placeholder": " Enter Forwarded To",
          "iNote": ""
        }],
        NewClass: [{
          "name": "New Class",
          "placeholder": " Enter New Class",
          "iNote": ""
        }],
        TrfCollegeAddress: [{
          "name": "New College Address",
          "placeholder": "New College Address",
          "iNote": ""
        }],
        CollegeUniversity: [{
          "name": "College/University",
          "placeholder": "Enter College/University Name",
          "iNote": ""
        }],
        BirthPlace: [{
          "name": "Birth Place",
          "placeholder": "Enter Birth Place",
          "iNote": ""
        }],
        BirthThasil: [{
          "name": "Birth Tahsil",
          "placeholder": "Enter Birth Tahsil",
          "iNote": ""
        }],
        BirthDistrict: [{
          "name": "Birth District",
          "placeholder": "Enter Birth District",
          "iNote": ""
        }],
        BirthState: [{
          "name": "Birth State",
          "placeholder": "Enter Birth State",
          "iNote": ""
        }],
        BirthCountry: [{
          "name": "Birth Country",
          "placeholder": "Enter Birth Country",
          "iNote": ""
        }],
        LastClass: [{
          "name": "Last Class",
          "placeholder": "Enter Last Class",
          "iNote": ""
        }],
        ScrutinyCompleted: [{
          "name": "Scrutiny Completed",
          "placeholder": "Enter Scrutiny Completed",
          "iNote": ""
        }],
        AdmissionFeeSummary: [{
          "name": "Admission Fee Summary",
          "placeholder": "Admission Fee Summary",
          "iNote": ""
        }],
        AdmissionFeeConsolidated: [{
          "name": "Admission Fee Consoleted",
          "placeholder": "Admission Fee Consoleted",
          "iNote": ""
        }],
        QuestionPer: [{
          "name": "Question %",
          "placeholder": "Enter Question %",
          "iNote": ""
        }],
        SelectQuestions: [{
          "name": "Select Questions",
          "placeholder": "Enter Selected Questions",
          "iNote": ""
        }],
        ApprovedBy: [{
          "name": "Approved By",
          "placeholder": "Enter Approved By",
          "iNote": ""
        }],
        BasedOnDate: [{
          "name": "Based On Date",
          "placeholder": "",
          "iNote": ""
        }],
        FinalSubmit: [{
          "name": "Final Submit",
          "placeholder": "",
          "iNote": ""
        }],
        LeavingCertificate: [{
          "name": "Leaving Certificate",
          "placeholder": "",
          "iNote": ""
        }],
        StudentID: [{
          "name": "Student ID",
          "placeholder": " Enter Student ID",
          "iNote": ""
        }],
        AadharNo: [{
          "name": "Aadhar No",
          "placeholder": " Enter Aadhar No",
          "iNote": ""
        }],
        PreviousSchoolName: [{
          "name": "Previous School Name",
          "placeholder": " Enter Previous School Name",
          "iNote": ""
        }],
        DateofAdmission: [{
          "name": "Date of Admission",
          "placeholder": "",
          "iNote": ""
        }],
        AdmissionClass: [{
          "name": "Admission Class",
          "placeholder": " Enter Admission Class",
          "iNote": ""
        }],
        DateofLeaving: [{
          "name": "Date of Leaving",
          "placeholder": "",
          "iNote": ""
        }],
        StudyingClass: [{
          "name": "Studying Class",
          "placeholder": " Enter Studying Class Name",
          "iNote": ""
        }],
        StudyingDate: [{
          "name": "Studying From Date",
          "placeholder": "",
          "iNote": ""
        }],
        ReasonofLeavingSchool: [{
          "name": "Reason of Leaving School",
          "placeholder": "Enter Reason of Leaving School",
          "iNote": ""
        }],
        PRNNOForHostel: [{
          "name": "Reg. No",
          "placeholder": "Enter Reg. No ",
          "iNote": ""
        }],
        // PRNNOForHostel: [{
        //   "name": "Reg. No No.",
        //   "placeholder": "Enter Reg. No.",
        //   "iNote": ""
        // }],
        CoursewiseAdmissionDetail: [{
          "name": "Program Wise Admission Students Detail",
          "placeholder": "Program Wise Admission Students Detail",
          "iNote": ""
        }],
        CoursewiseEnrollmentDetail: [{
          "name": "Program Wise Enrollment Students Detail",
          "placeholder": "Program Wise Enrollment Students Detail",
          "iNote": ""
        }],
        CoursewiseEnrollmentFeeDetail: [{
          "name": "Program Wise Enrollment Fee Detail",
          "placeholder": "Program Wise Enrollment Fee Detail",
          "iNote": ""
        }],
        Enrolled: [{
          "name": "Enrolled",
          "placeholder": "Enrolled",
          "iNote": ""
        }],
        NotEnrolled: [{
          "name": "Not-Enrolled",
          "placeholder": "Not-Enrolled",
          "iNote": ""
        }],
        ApplicationFees: [{
          "name": "Application Fees",
          "placeholder": "Enter Application Fees",
          "iNote": ""
        }],
        StudentListType: [{
          "name": "Student List Type",
          "placeholder": "",
          "iNote": ""
        }],
        UploadFile: [{
          "name": "Upload File",
          "placeholder": "",
          "iNote": ""
        }],
        BankRefNo: [{
          "name": "Bank Ref No",
          "placeholder": "",
          "iNote": ""
        }],
        PGIRefNo: [{
          "name": "PGI Ref No",
          "placeholder": "",
          "iNote": ""
        }],
        Ref5: [{
          "name": "Ref 5",
          "placeholder": "",
          "iNote": ""
        }],
        Ref3: [{
          "name": "Ref 3",
          "placeholder": "",
          "iNote": ""
        }],
        Ref2: [{
          "name": "Ref 2",
          "placeholder": "",
          "iNote": ""
        }],
        NetAmountRsPs: [{
          "name": "Net Amount Rs.Ps.",
          "placeholder": "",
          "iNote": ""
        }],
        DateofTxn: [{
          "name": "Date of Txn.",
          "placeholder": "",
          "iNote": ""
        }],
        SettlementDates: [{
          "name": "Settlement Date",
          "placeholder": "",
          "iNote": ""
        }],
        PONAME: [{
          "name": "Outcome Title",
          "placeholder": "Enter Outcome Title",
          "iNote": ""
        }],
        POCODE: [{
          "name": "Program Outcome Code",
          "placeholder": " Enter Program Outcome Code",
          "iNote": ""
        }],

        PODescription: [{
          "name": "Outcome Description",
          "placeholder": " Enter Outcome Description",
          "iNote": ""
        }],

        PEONAME: [{
          "name": "Objective Title",
          "placeholder": "Enter Objective Title",
          "iNote": ""
        }],
        PEOCODE: [{
          "name": "Objective Code",
          "placeholder": " Enter Objective Code",
          "iNote": ""
        }],
        PEODescription: [{
          "name": "Objective Description",
          "placeholder": " Enter Objective Description",
          "iNote": ""
        }],
        SpezProgram: [{
          "name": "Program",
          "placeholder": "",
          "iNote": ""
        }],
        SpezCourse: [{
          "name": "Degree Name",
          "placeholder": "",
          "iNote": ""
        }],
        SpezCourseType: [{
          "name": "Degree Type",
          "placeholder": "",
          "iNote": ""
        }],
        AddCompetency: [{
          "name": "Add Competency",
          "placeholder": "",
          "iNote": ""
        }],
        AddIndicators: [{
          "name": "Add Indicators",
          "placeholder": "",
          "iNote": ""
        }],
        Competency: [{
          "name": " Competency",
          "placeholder": "",
          "iNote": ""
        }],
        COMPDESC: [{
          "name": " Competency Description",
          "placeholder": " Enter Competency Description",
          "iNote": ""
        }],
        COMPCODE: [{
          "name": " Competency Code",
          "placeholder": "Enter Competency Code",
          "iNote": ""
        }],
        ProgramOutcome: [{
          "name": "Program Outcome",
          "placeholder": "Enter Program Outcome",
          "iNote": ""
        }],
        //Added for Program & Course Objetcive Report 14 Oct 2023
        ProgramObjectiveList: [{
          "name": "Program Objective List",
          "placeholder": "Enter Program Objective List",
          "iNote": ""
        }],
        CourseObjectiveList: [{
          "name": "Course Objective List",
          "placeholder": "Enter Course Objective List",
          "iNote": ""
        }],
        //end
        CourseOutCome: [{
          "name": "Course OutCome",
          "placeholder": "Enter Course OutCome",
          "iNote": ""
        }],
        ProgramIndicator: [{
          "name": "Program Indicator ",
          "placeholder": " Enter Program Indicator",
          "iNote": ""
        }],
        INDDESC: [{
          "name": " Indicator Description",
          "placeholder": "Enter Indicator Description",
          "iNote": ""
        }],
        INDCODE: [{
          "name": " Indicator Code",
          "placeholder": "Enter Indicator Code",
          "iNote": ""
        }],
        Indicator: [{
          "name": " Indicators ",
          "placeholder": "",
          "iNote": ""
        }],
        SubjectName: [{
          "name": " Subject Name ",
          "placeholder": " Enter Subject Name",
          "iNote": ""
        }],
        BloomsTaxanomyLevels: [{
          "name": " Blooms Taxanomy Levels",
          "placeholder": "Enter  Blooms Taxanomy Levels",
          "iNote": ""
        }],
        POTYPE: [{
          "name": "Outcome Type",
          "placeholder": "Enter Outcome Type",
          "iNote": ""
        }],
        WeightagePercentage: [{
          "name": "Weightage Percentage",
          "placeholder": "Enter Weightage Percentage",
          "iNote": ""
        }],
        NBACategory: [{
          "name": "NBA Category",
          "placeholder": "Enter NBA Category",
          "iNote": ""
        }],
        QNo: [{
          "name": "Question No.",
          "placeholder": "Enter Question No.",
          "iNote": ""
        }],
        QNoNew: [{
          "name": "Q.No.",
          "placeholder": "Enter Question No.",
          "iNote": ""
        }],

        SecNo: [{
          "name": "Sec.No.",
          "placeholder": "Enter Section No.",
          "iNote": ""
        }],
        QDescription: [{
          "name": "Description",
          "placeholder": "Enter Description:",
          "iNote": ""
        }],
        JobDescription: [{
          "name": "Job Description",
          "placeholder": "Enter Job Description:",
          "iNote": ""
        }],
        QMarks: [{
          "name": "Marks",
          "placeholder": "Enter Marks",
          "iNote": ""
        }],
        QIsCompulsory: [{
          "name": "Is Compulsory",
          "placeholder": "Select Is Compulsory",
          "iNote": ""
        }],
        QSubLevelApplicable: [{
          "name": "Sub Level Applicable",
          "placeholder": "Select Sub Level Applicable",
          "iNote": ""
        }],
        QSubLevelCount: [{
          "name": "Sub Level Count",
          "placeholder": "Enter Sub Level Count",
          "iNote": ""
        }],
        QCompulsoryCount: [{
          "name": "Compulsory Count",
          "placeholder": "Enter Compulsory Count",
          "iNote": ""
        }],
        QOptionalCount: [{
          "name": "Optional Count",
          "placeholder": "Enter Optional Count",
          "iNote": ""
        }],
        QSubLevelNo: [{
          "name": "Sub Level No",
          "placeholder": "Enter Sub Level No.",
          "iNote": ""
        }],
        QSubLevelDescription: [{
          "name": "Sub Level Description",
          "placeholder": "Enter Sub Level Description",
          "iNote": ""
        }],
        QSubQuestionMarks: [{
          "name": "Sub Level Marks",
          "placeholder": "Enter Sub Level Marks",
          "iNote": ""
        }],
        SubIsCompulsory: [{
          "name": "Is Compulsory",
          "placeholder": "Select Is Compulsory",
          "iNote": ""
        }],
        QuestionPaperStructure: [{
          "name": "Question Paper Structure",
          "placeholder": "",
          "iNote": ""
        }],
        BloomsLevel: [{
          "name": " Blooms Level",
          "placeholder": "Enter Blooms Level",
          "iNote": ""
        }],
        QSubLevelName: [{
          "name": "Sub Level Name",
          "placeholder": "Enter Sub Level Name",
          "iNote": ""
        }],
        Attempted: [{
          "name": "Attempted",
          "placeholder": "Enter Attempted",
          "iNote": ""
        }],
        ViewBloomsTaxonomy: [{
          "name": "View Bloom's Taxonomy",
          "placeholder": "",
          "iNote": ""
        }],
        COAttainment: [{
          "name": "CO Attainment",
          "placeholder": "",
          "iNote": ""
        }],
        COCODE: [{
          "name": "Course Outcome Code",
          "placeholder": "Enter Course Outcome Code",
          "iNote": ""
        }],
        ViewPaperStructure: [{
          "name": "View Paper Structure",
          "placeholder": "",
          "iNote": ""
        }],
        ProcessType: [{
          "name": "Process Type",
          "placeholder": "Select Process Type",
          "iNote": ""
        }],
        PercentageFrom: [{
          "name": "Percentage From (%)",
          "placeholder": "Enter Percentage From",
          "iNote": ""
        }],
        PercentageTo: [{
          "name": "Percentage Up To (%)",
          "placeholder": "Enter Percentage Up To",
          "iNote": ""
        }],
        LevelNo: [{
          "name": "Level No",
          "placeholder": "Enter Level No",
          "iNote": ""
        }],
        LoginValidUpTo: [{
          "name": "Login Valid Up To",
          "placeholder": "Enter Login Valid Up To",
          "iNote": ""
        }],
        CreatedOn: [{
          "name": "Created On",
          "placeholder": "Select Created On",
          "iNote": ""
        }],
        CategoryNBA: [{
          "name": "Direct/Indirect",
          "placeholder": "Enter Direct/Indirect",
          "iNote": ""
        }],
        ScholarshipApplicable: [{
          "name": "Scholarship Applicable",
          "placeholder": "Enter Scholarship Applicable",
          "iNote": ""
        }],
        IsScholarshipApplicable: [{
          "name": " Is Scholarship Applicable",
          "placeholder": " Select Is Scholarship Applicable",
          "iNote": ""
        }],
        Scholarship: [{
          "name": "Scholarship",
          "placeholder": "Enter Scholarship",
          "iNote": ""
        }],
        GovtApplicablePercentage: [{
          "name": "Govt.%",
          "placeholder": "Enter Govt.%",
          "iNote": ""
        }],
        CollectionPercentage: [{
          "name": "Collection %",
          "placeholder": "Enter Collection %",
          "iNote": ""
        }],
        ScholarshipAmount: [{
          "name": "Scholarship Amount",
          "placeholder": "Enter Scholarship Amount",
          "iNote": ""
        }],
        ScholarshipAmountForMIS: [{
          "name": "Expected Scholarship Amount",
          "placeholder": "Enter Expected Scholarship Amount",
          "iNote": ""
        }],
        ScholarshipAmountPayble: [{
          "name": "Sch. Payble Amt",
          "placeholder": "Enter Sch. Payble Amt",
          "iNote": ""
        }],
        ReceivedDate: [{
          "name": "Received Date",
          "placeholder": "Select Received Date",
          "iNote": ""
        }],
        CollectedBy: [{
          "name": "Received By",
          "placeholder": "Select Received By",
          "iNote": ""
        }],
        ReceivedAmountGovt: [{
          "name": "Received Amount",
          "placeholder": "Enter Received Amt.",
          "iNote": ""
        }],
        RefundAmount: [{
          "name": "Refund Amt.",
          "placeholder": "Enter Refund Amt.",
          "iNote": ""
        }],
        RefundDate: [{
          "name": "Refund Date",
          "placeholder": "Select Refund Date",
          "iNote": ""
        }],
        ReceivedAmount: [{
          "name": "Received Amt.",
          "placeholder": "Enter Received Amt.",
          "iNote": ""
        }],
        PaidByStudent: [{
          "name": "Paid By Student",
          "placeholder": "Enter Paid By Student",
          "iNote": ""
        }],
        AlumniName: [{
          "name": "Alumni Name",
          "placeholder": "Enter Alumni Name",
          "iNote": ""
        }],
        GrievanceType: [{
          "name": "Grievance Type",
          "placeholder": "Grievance Type",
          "iNote": ""
        }],
        GrievanceStatus: [{
          "name": "Grievance Status",
          "placeholder": "Grievance Status",
          "iNote": ""
        }],
        ItemType: [{
          "name": "Item Type",
          "placeholder": "Item Type",
          "iNote": ""
        }],
        EnquiryType: [{
          "name": "Enquiry Type",
          "placeholder": "Enquiry Type",
          "iNote": ""
        }],

        //Added 07 june2023
        // Status: [{
        //   "name": "Status",
        //   "placeholder": "Enter Enquiry Status",
        //   "iNote": ""
        // }],
        //end
        EnquiryStatus: [{
          "name": "Enquiry Status",
          "placeholder": "Enter Enquiry Status",
          "iNote": ""
        }],
        EnquiryDetails: [{
          "name": "Enquiry Details",
          "placeholder": "Enter Enquiry Details",
          "iNote": ""
        }],
        EnquiryReplay: [{
          "name": "Replay",
          "placeholder": "Enter Replay Details",
          "iNote": ""
        }],
        // GrievanceType: [{
        //   "name": "Type",
        //   "placeholder": "Grievance Type",
        //   "iNote": ""
        // }],
        ActionTaken: [{
          "name": "Action",
          "placeholder": "Action Taken",
          "iNote": ""
        }],
        PartyName: [{
          "name": "Party Name",
          "placeholder": "Select Party Name",
          "iNote": ""
        }],
        InwardNo: [{
          "name": "Inward No",
          "placeholder": "Enter Inward No.",
          "iNote": ""
        }],
        NETSETPass: [{
          "name": "NET/SET Pass",
          "placeholder": "NET/SET Pass",
          "iNote": ""
        }],
        InwardAmount: [{
          "name": "Amount",
          "placeholder": "Enter Inward Amount",
          "iNote": ""
        }],
        IssueNo: [{
          "name": "Issue No",
          "placeholder": "Enter Issue No.",
          "iNote": ""
        }],
        IssueDate: [{
          "name": "Issue Date",
          "placeholder": "Enter Issue Date.",
          "iNote": ""
        }],
        InwardDate: [{
          "name": "Inward Date",
          "placeholder": "Enter Inward Date",
          "iNote": ""
        }],
        InwardTime: [{
          "name": "Inward Time",
          "placeholder": "Enter Inward Time",
          "iNote": ""
        }],
        OutwardNo: [{
          "name": "Outward No",
          "placeholder": "Enter Outward No.",
          "iNote": ""
        }],
        OutwardDate: [{
          "name": "Outward Date",
          "placeholder": "Enter Outward Date",
          "iNote": ""
        }],
        OutwardTime: [{
          "name": "Outward Time",
          "placeholder": "Enter Outward Time",
          "iNote": ""
        }],
        SendTo: [{
          "name": "Send To",
          "placeholder": "Enter Send To",
          "iNote": ""
        }],
        DeliveryMode: [{
          "name": "Delivery Mode",
          "placeholder": "Enter Delivery Mode",
          "iNote": ""
        }],
        CourierPostName: [{
          "name": "Courier/Post Name",
          "placeholder": "Enter Courier/Post Name",
          "iNote": ""
        }],
        ShipmentNo: [{
          "name": "Shipment No.",
          "placeholder": "Enter Shipment No.",
          "iNote": ""
        }],
        Weight: [{
          "name": "Weight (Kg./Gm)",
          "placeholder": "Enter Weight (Kg./Gm)",
          "iNote": ""
        }],
        CuriorCharges: [{
          "name": "Courier/Post Charges(Rs.)",
          "placeholder": "Enter Courier/Post Charges(Rs.)",
          "iNote": ""
        }],
        SendBy: [{
          "name": "Send By",
          "placeholder": "Enter Send By",
          "iNote": ""
        }],
        ReceivedFrom: [{
          "name": "Received From",
          "placeholder": "Enter Received From",
          "iNote": ""
        }],
        AddressTo: [{
          "name": "Address To",
          "placeholder": "Enter Address To",
          "iNote": ""
        }],
        ReceivedBy: [{
          "name": "Received By",
          "placeholder": "Enter Received By",
          "iNote": ""
        }],
        ReceivedByContactNo: [{
          "name": "Received By Contact No.",
          "placeholder": "Enter Received By Contact No.",
          "iNote": ""
        }],
        ShipmentDetails: [{
          "name": " Shipment Details",
          "placeholder": " Shipment Details",
          "iNote": ""
        }],
        AddressToDetails: [{
          "name": " Address To Details",
          "placeholder": " Address To Details",
          "iNote": ""
        }],
        RegisterType: [{
          "name": " Register Type",
          "placeholder": " Register Type",
          "iNote": ""
        }],
        SubjectReason: [{
          "name": "Subject/Reason",
          "placeholder": "Enter Subject/Reason",
          "iNote": ""
        }],
        RequestType: [{
          "name": "Request Type",
          "placeholder": "Select Request Type",
          "iNote": ""
        }],
        ExamYear: [{
          "name": "Exam Year",
          "placeholder": "Select Exam Year",
          "iNote": ""
        }],
        GenRegStartsFrom: [{
          "name": "Gen.Reg.Starts From",
          "placeholder": "Enter Gen.Reg.Starts From ",
          "iNote": ""
        }],
        StudentNameAsTrascript: [{
          "name": "Student Name (As per transcript)",
          "placeholder": "Enter Student Name (As per transcript) ",
          "iNote": ""
        }],
        RegdNo: [{
          "name": " Regd. No.",
          "placeholder": "Enter Regd. No.",
          "iNote": ""
        }],
        DegreeReceivedType: [{
          "name": " Degree Received Type",
          "placeholder": "Enter Degree Received Type",
          "iNote": ""
        }],
        PhoneNo: [{
          "name": "Phone No.",
          "placeholder": "Enter Phone No.",
          "iNote": ""
        }],
        FacultyType: [{
          "name": "Faculty Type",
          "placeholder": "Enter Faculty Type",
          "iNote": ""
        }],
        ApplicationForm: [{
          "name": "Application Form",
          "placeholder": "",
          "iNote": ""
        }],
        ConvocationForm: [{
          "name": "Convocation Form",
          "placeholder": "",
          "iNote": ""
        }],
        CourseProgram: [{
          "name": "Course",
          "placeholder": "",
          "iNote": ""
        }],
        GenRegNo: [{
          "name": "Gen.Reg.No.",
          "placeholder": "",
          "iNote": ""
        }],
        NewGenRegNo: [{
          "name": "New Gen.Reg.No.",
          "placeholder": "",
          "iNote": ""
        }],
        PreQuestion: [{
          "name": "Previous Question",
          "placeholder": "Enter Previous Question",
          "iNote": ""
        }],
        LateTime: [{
          "name": "Max Late Time",
          "placeholder": "Enter Max Late Time",
          "iNote": ""
        }],
        ExtendedTimeFlag: [{
          "name": "Extended Time",
          "placeholder": "Select Extended Time Flag",
          "iNote": ""
        }],
        NegativeMarkPercentage: [{
          "name": "-ve Mark %",
          "placeholder": "Enter -ve Mark %",
          "iNote": ""
        }],
        BoardOfStudies: [{
          "name": "Board Of Studies",
          "placeholder": "Board Of Studies",
          "iNote": ""
        }],
        AccreditationStatus: [{
          "name": "Accreditation Status",
          "placeholder": "Enter Accreditation Status",
          "iNote": ""
        }],
        NotificationOrderNo: [{
          "name": "Notification Order No.",
          "placeholder": " Enter Notification Order No.",
          "iNote": ""
        }],
        TechnicalInterview: [{
          "name": "Technical Interview",
          "placeholder": "Select Technical Interview",
          "iNote": ""
        }],
        HRInterview: [{
          "name": "HR Interview",
          "placeholder": "Select HR Interview",
          "iNote": ""
        }],
        Enteredby: [{
          "name": "Entered by",
          "placeholder": "Enter Entered by",
          "iNote": ""
        }],
        Checkedby: [{
          "name": "Checked by",
          "placeholder": "Enter Checked by",
          "iNote": ""
        }],
        ReservationCategory1: [{
          "name": "Admission/Minority Category",
          "placeholder": "Select Admission/Minority Category",
          "iNote": ""
        }],
        Accepted: [{
          "name": "Accepted",
          "placeholder": "Accepted",
          "iNote": ""
        }],
        PaidAmount: [{
          "name": "Paid Amount",
          "placeholder": "Enter Paid Amount",
          "iNote": ""
        }],
        DiplomaFlag: [{
          "name": "Apply For Diploma",
          "placeholder": "Enter Apply For Diploma",
          "iNote": ""
        }],
        ManagementFlag: [{
          "name": "Apply For Management",
          "placeholder": "Enter Apply For Management",
          "iNote": ""
        }],
        AllotmentDate: [{
          "name": "Allotment Date",
          "placeholder": "Enter Allotment Date",
          "iNote": ""
        }],
        QuotaType: [{
          "name": "Quota Type",
          "placeholder": "Enter Quota Type",
          "iNote": ""
        }],
        CandidatesCategory: [{
          "name": "Candidates Category",
          "placeholder": "Enter Candidates Category",
          "iNote": ""
        }],
        AllottedSpecialCategory: [{
          "name": "Allotted Special Category",
          "placeholder": "Enter Allotted Special Category",
          "iNote": ""
        }],
        AllocatedCategory: [{
          "name": "Allocated Category",
          "placeholder": "Enter Allocated Category",
          "iNote": ""
        }],
        WeightagePoints: [{
          "name": "Weightage Points",
          "placeholder": "Enter Weightage Points",
          "iNote": ""
        }],
        HSCAgrilDiploma: [{
          "name": "HSC/Agril. Diploma %",
          "placeholder": "Enter HSC/Agril.Diploma %",
          "iNote": ""
        }],
        EntranceExam: [{
          "name": "Entrance Exam",
          "placeholder": "Enter Entrance Exam Name",
          "iNote": ""
        }],
        EntranceExamPer: [{
          "name": "Entrance Exam % ",
          "placeholder": "Enter Entrance Exam % ",
          "iNote": ""
        }],
        TotalPoints: [{
          "name": "Total Points",
          "placeholder": "Enter Total Points",
          "iNote": ""
        }],
        AllotmentLetterDocumentTobeupload: [{
          "name": "Allotment Letter Document To be Upload",
          "placeholder": "Enter Allotment Letter Document To be Upload",
          "iNote": ""
        }],
        ViewAllotmentLetter: [{
          "name": "View Allotment Letter",
          "placeholder": "Enter View Allotment Letter",
          "iNote": ""
        }],
        CourseWiseBlankMarkEntryList: [{
          "name": " CourseWise Blank Mark Entry List",
          "placeholder": " CourseWise Blank Mark Entry List",
          "iNote": ""
        }],
        // BlockCapacity: [{
        //   "name": "Block Capacity",
        //   "placeholder": "Block Capacity",
        //   "iNote": ""
        // }],
        CapacityPerBlock: [{
          "name": "Capacity Per Block",
          "placeholder": "Capacity Per Block",
          "iNote": ""
        }],
        NoOfBlock: [{
          "name": "No.Of Block",
          "placeholder": "No.Of Block",
          "iNote": ""
        }],
        PrintBlockwiseSeatingArrangement: [{
          "name": "Print blockwise seating arrangement...",
          "placeholder": "Print blockwise seating arrangement...",
          "iNote": ""
        }],
        // BlockNo: [{
        //   "name": "Block No.",
        //   "placeholder": "Block No.",
        //   "iNote": ""
        // }],
        Block: [{
          "name": "Block",
          "placeholder": "Block",
          "iNote": ""
        }],
        RoomCapacity: [{
          "name": "Room Capacity",
          "placeholder": "Enter Room Capacity",
          "iNote": ""
        }],
        //Next: [{
        //    "name": "Next",
        //    "placeholder": "Next",
        //    "iNote": ""
        //}],
        ReceiptDetails: [{
          "name": "Receipt Details",
          "placeholder": "Receipt Details",
          "iNote": ""
        }],
        CancellationType: [{
          "name": "Cancellation Type",
          "placeholder": "Cancellation Type",
          "iNote": ""
        }],
        FormStatus: [{
          "name": "Form Cancel Status",
          "placeholder": "Form Cancel Status",
          "iNote": ""
        }],
        LetterNo: [{
          "name": "Letter No",
          "placeholder": "Enter Letter No",
          "iNote": ""
        }],
        ChangeExamInstance: "Change Exam Instance",

        // QuotaType: [{
        //   "name": "Quota Type",
        //   "placeholder": "Quota Type",
        //   "iNote": ""
        // }],
        PRN: [{
          "name": "Reg. No.",
          "placeholder": "Enter Reg. No.",
          "iNote": ""
        }],
        NewStudentName: [{
          "name": "New Student Name",
          "placeholder": "Enter New Student Name",
          "iNote": ""
        }],
        AcademicPatternName: [{
          "name": "Academic Pattern Name",
          "placeholder": "Enter Academic Pattern Name",
          "iNote": ""
        }],
        AcademicPatternShortName: [{
          "name": "Academic Pattern Short Name",
          "placeholder": "Enter Academic Pattern Short Name",
          "iNote": ""
        }],
        MinMark: [{
          "name": "Minimum Mark ",
          "placeholder": "Enter Minimum Mark ",
          "iNote": ""
        }],
        MaxMark: [{
          "name": " Maximum Mark",
          "placeholder": "Enter Maximum Mark",
          "iNote": ""
        }],
        OrdinanceMark: [{
          "name": "Ordinance Mark",
          "placeholder": "Enter Ordinance Mark",
          "iNote": ""
        }],
        // OrdinanceName: [{
        //   "name": "Ordinance Name",
        //   "placeholder": "Enter Ordinance Name",
        //   "iNote": ""
        // }],
        // TimeTableStatus: [{
        //   "name": "Status",
        //   "placeholder": "Enter Status",
        //   "iNote": ""
        // }],
        PaymentFlagStatus: [{
          "name": "Payment Status",
          //"placeholder": "Enter Status",
          //"iNote": ""
        }],
        CAPCenterUser: [{
          "name": "CAP Center User",
          "placeholder": "Enter CAP Center User",
          "iNote": ""
        }],
        //ConfirmButton: [{
        //    "name": "Confirm",
        //    //"placeholder": "Enter CAP Center User",
        //    //"iNote": ""
        //}],
        ConfirmButton: "Confirm",

        MeetingName: [{
          "name": "Meeting No.",
          "placeholder": "Enter Meeting No.",
          "iNote": ""
        }],
        CentreName: [{
          "name": "Center Name",
          "placeholder": "Enter Center Name",
          "iNote": ""
        }],
        StudentMothersName: [{
          "name": "Mother Name",
          "placeholder": "Enter Mothers Name",
          "iNote": ""
        }],
        EmbassyRefNo: [{
          "name": "Embassy Letter Reference Number",
          "placeholder": "Enter Embassy Letter Reference Number",
          "iNote": ""
        }],
        FRORefNo: [{
          "name": "FRO Letter Reference Number",
          "placeholder": "Enter FRO Letter Reference Number",
          "iNote": ""
        }],
        UniversityRefNo: [{
          "name": "University Letter Reference Number  ",
          "placeholder": "Enter University Letter Reference Number",
          "iNote": ""
        }],
        CompQuestion: [{
          "name": "Compulsory Question",
          "placeholder": "Enter Compulsory Question",
          "iNote": ""
        }],
        CAPStartDate: [{
          "name": "CAP Start Date",
          "placeholder": "Select CAP Start Date",
          "iNote": ""
        }],
        CAPEndDate: [{
          "name": "CAP End Date",
          "placeholder": "Select CAP End Date",
          "iNote": ""
        }],
        ReceivingMarksDate: [{
          "name": "Receiving Marks Date",
          "placeholder": "Select Receiving Marks Date",
          "iNote": ""
        }],
        RepeatedCount: [{
          "name": "Occurrence Count",
          "placeholder": "Enter Occurrence Count",
          "iNote": ""
        }],
        CopyFeeStructure: [{
          "name": "Copy Fee Structure",
          "placeholder": "Copy Fee Structure",
          "iNote": ""
        }],
        SelectSpecializationToChange: [{
          "name": "Select Specialization to Change",
          "placeholder": "Select Specialization to Change",
          "iNote": ""
        }],
        SpecializationToChangeRemark: [{
          "name": " Specialization  Change Remark",
          "placeholder": " Enter Specialization Change Remark",
          "iNote": ""
        }],
        ApproveButton: "Approve Request ",

        ResultQuery: [{
          "name": "Result Query Type :",
          "placeholder": "Enter Result Query Type",
          "iNote": ""
        }],
        SelectCollegeToChange: [{
          "name": "Select School to Change",
          "placeholder": "Select School to Change",
          "iNote": ""
        }],
        CollegeToChangeRemark: [{
          "name": " School Change Remark",
          "placeholder": " Enter School Change Remark",
          "iNote": ""
        }],


        SelectCenterToChange: [{
          "name": "Select Center to Change",
          "placeholder": "Select Center to Change",
          "iNote": ""
        }],
        CenterToChangeRemark: [{
          "name": " Center Change Remark",
          "placeholder": " Enter Center Change Remark",
          "iNote": ""
        }],

        CurrentCenter: [{
          "name": " Current Center",
          "placeholder": " Enter Current Center",
          "iNote": ""
        }],

        SelectTransferCollegeName: [{
          "name": "Select Transfer College Name",
          "placeholder": "Select Transfer College Name",
          "iNote": ""
        }],
        TransferCollegeAddress: [{
          "name": " Transfer College Address",
          "placeholder": " Enter Transfer College Address",
          "iNote": ""
        }],

        PrintForm: "Print Form",

        SemesterPart: [{
          "name": " Semester/Part",
          "placeholder": " ",
          "iNote": ""
        }],
        SemesterPartNo: [{
          "name": " Semester/Part No.",
          "placeholder": " ",
          "iNote": ""
        }],

        PaperSetBalance: [{
          "name": " Paper Set Balance",
          "placeholder": "Paper Set Balance ",
          "iNote": ""
        }],
        RegularPaperSetBalance: [{
          "name": "Regular Paper Set Balance",
          "placeholder": " Regular Paper Set Balance",
          "iNote": ""
        }],
        DateAndTime: [{
          "name": "Date & Time",
          "placeholder": "Date & Time",
          "iNote": ""
        }],
        BeforeTime: [{
          "name": "Before Time ( in minutes)",
          "placeholder": "Before Time (in minutes) ",
          "iNote": ""
        }],
        Download: [{
          "name": "Download",
          "placeholder": "Download",
          "iNote": ""
        }],

        SystemDate: [{
          "name": "System Date",
          "placeholder": "System Date",
          "iNote": ""
        }],
        SystemTime: [{
          "name": "System Time",
          "placeholder": "System Time",
          "iNote": ""
        }],
        SystemDateTime: [{
          "name": "System Date & Time",
          "placeholder": "System Date & Time",
          "iNote": ""
        }],
        Salutation: [{
          "name": "Salutation",
          "placeholder": "Enter Salutation",
          "iNote": ""
        }],
        PaperDate: [{
          "name": "Paper Date",
          "placeholder": " Select Paper Date",
          "iNote": ""
        }],
        PaperDatewiseDetail: [{
          "name": "Paper Datewise Detail",
          "placeholder": "",
          "iNote": ""
        }],
        //Commeneted as per Discussion Repetaed the code 17 oct 2023
        //CourseName: [{
        //    "name": "Course Name",
        //    "placeholder": " Course Name",
        //    "iNote": ""
        //}],
        NoOfStudents: [{
          "name": "No.Of Students",
          "placeholder": " No.Of Students",
          "iNote": ""
        }],
        MobileOTPNew: [{
          "name": "OTP (To Download Question Paper) ",
          "placeholder": "Enter OTP (To Download Question Paper) ",
          "iNote": ""
        }],


        ExaminerNameForLetter: [{
          "name": "Examiner Name",
          "placeholder": "Enter Examiner Name",
          "iNote": ""
        }],
        QuestionSetName: [{
          "name": "Question Set Name",
          "placeholder": "Select Question Set Name",
          "iNote": ""
        }],

        PreviousExamCategory: [{
          "name": "Previous Exam Category",
          "placeholder": "",
          "iNote": ""
        }],
        SetsDrawn: [{
          "name": "Sets Drawn",
          "placeholder": "Enter Sets Drawn",
          "iNote": ""
        }],

        CourseFees: [{
          "name": "Course Fees",
          "placeholder": " Enter Course Fees",
          "iNote": ""
        }],
        LocalConveyanceAllowance: [{
          "name": "Local Conveyance Allowance",
          "placeholder": "Local Conveyance Allowance",
          "iNote": ""
        }],

        AllowanceAsPerBasicPay: [{
          "name": "Allowance As Per Basic Pay",
          "placeholder": " Enter Allowance As Per Basic Pay",
          "iNote": ""
        }],
        OtherAllowance: [{
          "name": "Other Allowance",
          "placeholder": "Other Allowance",
          "iNote": ""
        }],

        AllottedFees: [{
          "name": "Allotted Fees",
          "placeholder": " Enter Allotted Fees",
          "iNote": ""
        }],

        ChairmanAllowance: [{
          "name": "Chairman Allowance",
          "placeholder": "Chairman Allowance",
          "iNote": ""
        }],
        TA: [{
          "name": "TA",
          "placeholder": "TA",
          "iNote": ""
        }],

        DA: [{
          "name": "DA",
          "placeholder": "DA",
          "iNote": ""
        }],

        TranslationChanges: [{
          "name": "Translation Changes",
          "placeholder": "Translation Changes",
          "iNote": ""
        }],
        // TotalFees: [{
        //   "name": "Total Fees",
        //   "placeholder": "Total Fees",
        //   "iNote": ""
        // }],

        DateofJourney: [{
          "name": "Date Of Journey",
          "placeholder": "Date Of Journey",
          "iNote": ""
        }],
        // TranslationChanges: [{
        //   "name": "Translation Changes",
        //   "placeholder": "Translation Changes",
        //   "iNote": ""
        // }],
        FromPlace: [{
          "name": "From Place",
          "placeholder": "From Place",
          "iNote": ""
        }],

        ToPlace: [{
          "name": "To Place",
          "placeholder": "To Place",
          "iNote": ""
        }],
        TravellingMode: [{
          "name": "Travelling Mode",
          "placeholder": "Travelling Mode",
          "iNote": ""
        }],

        TotalDist: [{
          "name": "Total Distance",
          "placeholder": "Total Distance",
          "iNote": ""
        }],
        TimeIn: [{
          "name": "Time In",
          "placeholder": "Enter Time In",
          "iNote": ""
        }],

        TimeOut: [{
          "name": "Time Out",
          "placeholder": "Enter Time Out",
          "iNote": ""
        }],

        MarathiLang: [{
          "name": "Marathi",
          "placeholder": "Marathi",
          "iNote": ""
        }],
        HindiLang: [{
          "name": "Hindi",
          "placeholder": "Hindi",
          "iNote": ""
        }],

        SanskritLang: [{
          "name": "Sanskrit",
          "placeholder": "Sanskrit",
          "iNote": ""
        }],

        subjectdetails: [{
          "name": "Subject Details",

        }],

        SubjectSelect: [{
          "name": "Select",

        }],

        Youcanselectonly: [{
          "name": "You can select",

        }],
        CoursePerSemester: [{
          "name": "course per semester",

        }],

        //AptFromDate: [{
        //    "name": "Appointment From Date ",

        //}],

        //AptToDate: [{
        //    "name": "Appointment To Date",

        //}],

        AptFromDate: [{
          "name": "Apt From Date ",

        }],

        AptToDate: [{
          "name": "Apt To Date",

        }],

        CentreName1: [{
          "name": "Center/ School Name",
          "placeholder": "Enter Center/School Name",
          "iNote": ""
        }],

        DocumentName: [{
          "name": "Document Name",
          "placeholder": "",
          "iNote": ""
        }],

        DocumentShortName: [{
          "name": "Document Short Name",
          "placeholder": "",
          "iNote": ""
        }],

        DocumentCode: [{
          "name": "Document Code",
          "placeholder": "",
          "iNote": ""
        }],
        SpecializationID: [{
          "name": "Specialization ID",
          "placeholder": "",
          "iNote": ""
        }],
        ProgramID: [{
          "name": "Program ID",
          "placeholder": "",
          "iNote": ""
        }],
        //Added for Academic NEP  27 July2023
        NEPCourseType: [{
          "name": "NEP Course Type",
          "placeholder": "Enter NEP Course Type",
          "iNote": ""
        }],
        NEPCourseTypeName: [{
          "name": "NEP Course Type Name",
          "placeholder": "Enter NEP Course Type Name",
          "iNote": ""
        }],
        NEPCourseGroup: [{
          "name": "NEP Course Group",
          "placeholder": "Enter NEP Course Group",
          "iNote": ""
        }],
        NEPCourseGroupName: [{
          "name": "NEP Course Group Name",
          "placeholder": "Enter NEP Course Group Name",
          "iNote": ""
        }],
        NEPCourseGroupShortName: [{
          "name": "NEP Course Group Short Name",
          "placeholder": "Enter NEP Course Group Short Name",
          "iNote": ""
        }],

        NEPCoursegGroupsDef: [{
          "name": "NEP Course Groups Definition",
          "placeholder": "Enter NEP Course Groups Definition",
          "iNote": ""
        }],
        NoofCourse: [{
          "name": "No.of Course",
          "placeholder": "Enter No. of Course",
          "iNote": ""
        }],
        NoofAddCourses: [{
          "name": "No.of Add Courses",
          "placeholder": "Enter No.of Add Courses",
          "iNote": ""
        }],
        // ProgramType: [{
        //   "name": "Program Type",
        //   "placeholder": "Select Program Type",
        //   "iNote": ""
        // }],
        MaxCredits: [{
          "name": "Max Credits",
          "placeholder": "Enter Max Credits",
          "iNote": ""
        }],
        MinCredits: [{
          "name": "Min Credits",
          "placeholder": "Enter Min Credits",
          "iNote": ""
        }],
        AdmissionCancel: [{
          "name": "Admission Cancel",
          "placeholder": "Admission Cancel",
          "iNote": ""
        }],
        AdmissionReceiptCancel: [{
          "name": "Admission And ReceiptCancel",
          "placeholder": "Admission and ReceiptCancel",
          "iNote": ""
        }],
        ExamFormCancel: [{
          "name": "Exam Form Cancel",
          "placeholder": "Exam Form Cancel",
          "iNote": ""
        }],
        ExamFormandReceiptCancel: [{
          "name": "Exam Form and Receipt Cancel",
          "placeholder": "Exam Form and Receipt Cancel",
          "iNote": ""
        }],
        OnReceiptNumber: [{
          "name": "On Receipt Number",
          "placeholder": "On Receipt Number",
          "iNote": ""
        }],
        Admission: [{
          "name": "Admission",
          "placeholder": "Admission",
          "iNote": ""
        }],
        // Enrolment: [{
        //   "name": "Enrolment",
        //   "placeholder": "Enrolment",
        //   "iNote": ""
        // }],
        // Approved: [{
        //   "name": "Approved",
        //   "placeholder": "Approved",
        //   "iNote": ""
        // }],
        NotApproved: [{
          "name": "Not Approved",
          "placeholder": "Not Approved",
          "iNote": ""
        }],
        // Pending: [{
        //   "name": "Pending",
        //   "placeholder": "Pending",
        //   "iNote": ""
        // }],
        Reject: [{
          "name": "Reject",
          "placeholder": "Reject",
          "iNote": ""
        }],
        // Rejected: [{
        //   "name": "Rejected",
        //   "placeholder": "Rejected",
        //   "iNote": ""
        // }],
        Paid: "Paid",

        Unpaid: "Unpaid",
        // Online: "Online",
        Online1: "Online",
        SettlementDate: "Settlement Date",
        // ReceiptDate: "Receipt Date",
        ConfirmedStudent: "Confirmed Student",
        CanceledStudent: "Canceled Student",
        BankDetailsPresent: "Bank Details Present",
        // BankDetails: "Bank Details",
        BankDetailsNotPresent: "Bank Details Not Present",
        CategoryWiseStudentList: "CategoryWise Student List",
        PhysicalDisabilityStudentList: "Physical Disability Student List",
        OnlinePayment: [{
          "name": "Online(Payment Gateway)",
          "placeholder": "Online(Payment Gateway)",
          "iNote": ""
        }],
        Cash: [{
          "name": "Cash",
          "placeholder": "Cash",
          "iNote": ""
        }],
        DD_NEFT: [{
          "name": "DD/NEFT",
          "placeholder": "DD/NEFT",
          "iNote": ""
        }],

        NEFT: [{
          "name": "NEFT",
          "placeholder": "NEFT",
          "iNote": ""
        }],
        OnlineTransfer: [{
          "name": "Online Transfer",
          "placeholder": "Online Transfer",
          "iNote": ""
        }],
        Weightage: [{
          "name": " Weightage (In %)",
          "placeholder": "Enter Marks Weightage",
          "iNote": ""
        }],
        // Cheque: [{
        //   "name": "Cheque",
        //   "placeholder": "Cheque",
        //   "iNote": ""
        // }],
        CollegeReceiptNo: [{
          "name": "College Receipt No.",
          "placeholder": "College Receipt No.",
          "iNote": ""
        }],


        //end

        //-------------------------------29July 2023--------------------------------------------------//


        Stream: [{
          "name": "Science Stream",
          "placeholder": "Enter  Science Stream Name",
          "iNote": ""
        }],


        ProgramName: [{
          "name": "Program Name",
          "placeholder": "Enter Program Name",
          "iNote": ""
        }],

        DepartmentName: [{
          "name": "Department Name",
          "placeholder": "Enter Department Name",
          "iNote": ""
        }],
        DepartmentShortName: [{
          "name": "Department Short Name",
          "placeholder": "Enter Department Short Name",
          "iNote": ""
        }],
        PurposeName: [{
          "name": "Purpose Name",
          "placeholder": "Enter Purpose Name",
          "iNote": ""
        }],
        PurposeCode: [{
          "name": "Purpose Code",
          "placeholder": "Enter Purpose Code",
          "iNote": ""
        }],

        AdmissionApprovalStatus: [{
          "name": "Admission Approval Status",
          "placeholder": "Select Admission Approval Status",
          "iNote": ""
        }],
        TemporaryRegNo: [{
          "name": "Temporary Reg.No.",
          "placeholder": "Enter Temporary Reg.No.",
          "iNote": ""
        }],

        AdmissionForm: [{
          "name": "Admission Form",
          "placeholder": "Enter Admission Form",
          "iNote": ""
        }],
        SubjectWiseAdmittedCount: [{
          "name": "Subject Wise Admitted Count",
          "placeholder": "Enter Subject Wise Admitted Count",
          "iNote": ""
        }],

        AdmissionReciept: [{
          "name": "Admission Reciept",
          "placeholder": "Enter Admission Reciept",
          "iNote": ""
        }],
        ApprovedStatus: [{
          "name": "ApprovedStatus",
          "placeholder": "ApprovedStatus",
          "iNote": ""
        }],
        NETSET: [{
          "name": "Is Net/Set Passed?",
          "placeholder": "Is Net/Set Passed?",
          "iNote": ""
        }],
        RegisteredNotApplied: [{
          "name": "Registered Not Applied",
          "placeholder": "",
          "iNote": ""
        }],
        Applied: [{
          "name": "Applied",
          "placeholder": "",
          "iNote": ""
        }],
        Other: [{
          "name": "Other",
          "placeholder": "",
          "iNote": ""
        }],
        // Cash: [{
        //   "name": "Cash",
        //   "placeholder": "",
        //   "iNote": ""
        // }],
        CoursePart: "Course Part",
        SortBy: "Sort By:",
        EnterPRN: "Enter Reg. No:",
        EnterABCID: "Enter ABCID",
        // All: "All",
        Up: "Up",
        Down: "Down",
        Junior: "Junior",
        Senior: "Senior",
        // ReceiptDate: "Receipt Date",
        // SettlementDate: "Settlement Date",
        // EnterABCID: "Enter ABCID",
        // EnterABCID: "Enter ABCID",
        TotalPaidFees: "Total Paid Fees",
        PendingDueFees: "Pending Due Fees",
        FirstTerm: "First Term ",
        SecondTerm: "Second Term ",
        SelectMonth: "Select Month",
        Urban: "Urban",
        Rural: "Rural",
        Tribal: "Tribal",
        Single: "Single",
        Married: "Married",
        Pass: "Pass",
        Fail: "Fail",
        // Appearing: "Appearing",
        Clerk: "Clerk",
        Cashier: "Cashier",
        Student: "Student",
        CenterDistrictID: "CenterDistrictID",
        RejectionReason: "Rejection Reason",
        List: "List",
        CREDITS: "CREDITS",
        CREDITPOINTS: "CREDIT POINTS",
        GRADEPOINTS: "GRADE POINTS",
        Details: "Details",
        StudentResult: "Student Result",
        CreditEarned: [{
          "name": "Credit Earned",
          "placeholder": "Enter Credit Earned",
          "iNote": ""
        }],

        StudentGPA: "Student GPA",
        // Student: "Student",
        College_Branch: "School/Branch",
        FirstEntry: "First Entry",
        SecondEntry: "Second Entry",
        ExamResultDate: "Exam Result Date",
        CSV: "CSV",
        Excel: "Excel",
        OfficeCopy: "Office Copy",
        FinalCopy: "Final Copy",
        UniversityCopy: "University Copy",
        CollegeCopy: "College Copy",
        WithHeading: "With Heading",
        WithoutHeading: "Without Heading",

        AcceptReject: [{
          "name": "Accept/Reject",
          "placeholder": "Enter Accept/Reject",
          "iNote": ""
        }],
        Note: " Note: ",

        // Online: "Online(Payment Getway)",



        MobileO: "Mobile(Only Students)",
        EmailO: "Email(Only Students)",
        StackholderM: "Stakeholder Mobile(Only Students and Stakeholder)",
        StackholderE: "Stakeholder Email(Only Students and Stakeholder)",



        MarksDataImportSummary: "Marks Data Import Summary :",
        SeatNumberWise: "Seat Number Wise",
        CodeNumberWise: "Code Number Wise",
        GoToCashierForm: "GoToCashierForm",
        GetNewFeeStructure: "Get New Fee Structure",
        InitilizePayment: "Initilize Payment",
        Initilized_UnPaid: "Initilized/UnPaid",
        Initilized_Paid: "Initilized/Paid",
        EnrollmentStudents: "Enrollment Students",
        FresherStudents: "Fresh Students",
        // Compulsory: "Compulsory",
        Compulsory1: "Compulsory",
        Optional: "Optional",
        WithScheduleOnly: "With Schedule Only",
        AllIncludingSchedule: "All Including Schedule",
        Mark: "Mark",
        MarkG: "Mark/Grade",
        AddToSubjectToSyllabus: "Add To Subject To Syllabus",
        //Added  03 August2023
        CharacterCounter: "Character Counter",
        ScheduledTask: "Scheduled Task",
        UnscheduledTask: "Unscheduled Task",
        Mobile: "Mobile",
        Email: "Email",
        // Date: "Date",
        Assignment: "Assignment",
        Project: "Project",
        OrderBy: "Order By",
        FieldName: "Field Name",
        ReportFieldName: "Report Field Name",
        Name1: "Name",
        TeachingScheme: "Teaching Scheme",
        Credits: "Credits",

        //----------------------------------29 july 2023 End-----------------------------------------//

        //Added For Bank Loan Letter Request 04Sep2023
        StudentRegisteredMobile: [{
          "name": "Student Registered Mobile No",
          "placeholder": "Enter Student Registered Mobile No",
          "iNote": ""
        }],
        StudentRequestID: [{
          "name": "Request ID",
          "placeholder": "",
          "iNote": ""
        }],
        StudentRequestDate: [{
          "name": "Request Date",
          "placeholder": "Enter Request Date",
          "iNote": ""
        }],
        CreditedDate: [{
          "name": "Credited Date",
          "placeholder": "Enter Credited Date",
          "iNote": ""
        }],

        AppliedToBank: [{
          "name": "Applied To Bank",
          "placeholder": "Enter Applied To Bank",
          "iNote": ""
        }],
        ReqApproved: [{
          "name": "Request Status ",
          "placeholder": "Select Req.Approved",
          "iNote": ""
        }],
        GenerationStatus: [{
          "name": "Generation Status ",
          "placeholder": "Select Generation Status",
          "iNote": ""
        }],
        SanctionStatus: [{
          "name": "Sanction Status ",
          "placeholder": "Select Sanction Status",
          "iNote": ""
        }],
        RequestOnly: [{
          "name": "Request Only",
          "placeholder": "Select Request Only",
          "iNote": ""
        }],
        LetterGenerated: [{
          "name": "Letter Generated ",
          "placeholder": "Select Letter Generated",
          "iNote": ""
        }],
        CollegeLetter: [{
          "name": "School Letter ",
          "placeholder": "Select School Letter",
          "iNote": ""
        }],
        LoanAmount: [{
          "name": "Loan Amount",
          "placeholder": "Enter Loan Amount",
          "iNote": ""
        }],
        StudentDetails: [{
          "name": "Student Details",
          "placeholder": "Enter Personal Details",
          "iNote": ""
        }],
        ConfirmationApprovalLoanDetails: [{
          "name": "Confirmation Approval Loan Details",
          "placeholder": "Confirmation Approval Loan Details",
          "iNote": ""
        }],
        ConfirmationApprovalLoan: [{
          "name": "Loan Amount Credited in Institute Bank or not?",
          "placeholder": "Loan Amount Credited in Institute Bank or not?",
          "iNote": ""
        }],

        StudentBankLoanDetails: [{
          "name": " Bank Loan Details",
          "placeholder": "Enter  Bank Loan Details",
          "iNote": ""
        }],
        SanctionedLoanDetails: [{
          "name": "Sanctioned Loan Details",
          "placeholder": "Enter Sanctioned Loan Details",
          "iNote": ""
        }],
        BankLetterDate: [{
          "name": "Bank Letter Date",
          "placeholder": "bank Letter Date",
          "iNote": ""
        }],
        BankLetterNoID: [{
          "name": "Bank Letter NO/ID",
          "placeholder": "Enter Bank Letter NO/ID",
          "iNote": ""
        }],
        LoanSanctionedAmount: [{
          "name": "Sanctioned Amount",
          "placeholder": "Enter Loan Sanctioned Amount",
          "iNote": ""
        }],
        StudentAccountNo: [{
          "name": " Account No.",
          "placeholder": "Enter  Account No.",
          "iNote": ""
        }],
        StudentAccountType: [{
          "name": " Account Type.",
          "placeholder": "Select Account Type.",
          "iNote": ""
        }],
        BankAddress: [{
          "name": "Bank Address",
          "placeholder": "Enter Bank Address",
          "iNote": ""
        }],
        InstituteBankDetails: [{
          "name": "Institute Bank  Details",
          "placeholder": "Enter Institute Bank  Details",
          "iNote": ""
        }],

        AllocationFor: [{
          "name": "Allocation For.",
          "placeholder": "Allocation For.",
          "iNote": ""
        }],
        HODAllocation: [{
          "name": "HOD Allocation",
          "placeholder": "",
          "iNote": ""
        }],
        GuideAllocation: [{
          "name": "Guide Allocation",
          "placeholder": "",
          "iNote": ""
        }],

        //GuideAllocate: "Guide Allocate",
        //HODAllocate: "HOD Allocate",
        //ApprovedDate: "Approved Date",
        GuideAllocate: [{
          "name": "Guide Allocate",
          "placeholder": "",
          "iNote": ""
        }],
        HODAllocate: [{
          "name": "HOD Allocate",
          "placeholder": "",
          "iNote": ""
        }],
        // ApprovedDate: [{
        //   "name": "Approved Date",
        //   "placeholder": "",
        //   "iNote": ""
        // }],
        GuideName: [{
          "name": "Guide Name",
          "placeholder": "",
          "iNote": ""
        }],
        HODName: [{
          "name": "HOD Name",
          "placeholder": "",
          "iNote": ""
        }],


        SavingAC: "Saving Account",
        CurrentAC: "Current Account",
        Sanctioned: "Sanctioned",
        NotSanctioned: "Not Sanctioned",
        UploadLetter: "Upload Bank Letter",
        //end

        //Added  for Student sanction Entry  20 Sep 2023
        Upload_Doc1: [{
          "name": "Upload Doc1",
          "placeholder": "Upload Doc1",
          "iNote": ""
        }],
        Upload_Doc2: [{
          "name": "Upload Doc2",
          "placeholder": "Upload Doc2",
          "iNote": ""
        }],
        Upload_Doc3: [{
          "name": "Upload Doc3",
          "placeholder": "Upload Doc3",
          "iNote": ""
        }],
        Upload_Doc4: [{
          "name": "Upload Doc4",
          "placeholder": "Upload Doc4",
          "iNote": ""
        }],

        CurrentPHDStudents: [{
          "name": "Current PHD Students",
          "placeholder": "Current PHD Students",
          "iNote": ""
        }],
        TotalPHDStudents: [{
          "name": "Total PHD Students",
          "placeholder": "Total PHD Students",
          "iNote": ""
        }],
        SchoolCollegeUniversity: [{
          "name": "School/College/University",
          "placeholder": "School/College/University",
          "iNote": ""
        }],

        PublishON: [{
          "name": "Publish On",
          "placeholder": "Select Publish On",
          "iNote": ""
        }],
        NoOfResearchProjects: [{
          "name": "No.of Research Projects",
          "placeholder": "Enter No.of Research Projects",
          "iNote": ""
        }],
        NoOfPHDStudentsGuidedForPHD: [{
          "name": "No.of PHD Students Guided ",
          "placeholder": "Enter No.of PHD Students Guided ",
          "iNote": ""
        }],
        NoOfMPhilStudentsGuidedForMPhil: [{
          "name": "No.of M.Phil Students Guided ",
          "placeholder": "Enter No.of M.Phil Students Guided ",
          "iNote": ""
        }],
        NoOfPHDStudentsUnderGuidanceCurrently: [{
          "name": "No.of PHD Students Under Guidance (Currently)",
          "placeholder": "Enter No.of PHD Students Under Guidance (Currently)",
          "iNote": ""
        }],
        NoOfResearchProjectsCompleted: [{
          "name": "No.of Research Projects Completed Funded By UGC/Gov.of MH",
          "placeholder": "Enter No.of Research Projects Completed",
          "iNote": ""
        }],
        GuideHODName: [{
          "name": "Guide/ HOD Name",
          "placeholder": "Enter Guide/ HOD Name",
          "iNote": ""
        }],

        ProgressReport: [{
          "name": "Progress",
          "iNote": ""
        }],
        SynopsisReport: [{
          "name": "Synopsis",
          "iNote": ""
        }],
        ThesisReport: [{
          "name": "Thesis",
          "iNote": ""
        }],

        ReportFile: [{
          "name": "Report File",
          "iNote": ""
        }],

        //end

        //Added for  Library Mgt Module 02 Oct 2023 Gandhi Jayanti
        //LibraryMgt
        //added for Library At Glance Report 28 August2023
        Students: "Students",
        Staff: "Staff",
        Guest: "Guest",
        AccessNoWise: [{
          "name": "Access No Wise",
          "placeholder": "",
          "iNote": ""
        }],
        Semesterwise: [{
          "name": "Semester Wise",
          "placeholder": "",
          "iNote": ""
        }],
        YearWise: [{
          "name": "Year Wise",
          "placeholder": "",
          "iNote": ""
        }],
        CountWise: [{
          "name": "Count Wise",
          "placeholder": "",
          "iNote": ""
        }],
        //end
        AccessNo: [{
          "name": "Access No.",
          "placeholder": "Access No",
          "iNote": ""
        }],
        BookAccessNo: [{
          "name": "Book Accession No.",
          "placeholder": "Book Access No",
          "iNote": ""
        }],
        BookName: [{
          "name": "Book Name",
          "placeholder": "Book Name",
          "iNote": ""
        }],
        AuthorName: [{
          "name": "Author Name",
          "placeholder": "Enter Author Name",
          "iNote": ""
        }],
        AuthorName1: [{
          "name": "Author Name 1",
          "placeholder": "Enter Author Name 1",
          "iNote": ""
        }],
        AuthorName2: [{
          "name": "Author Name 2",
          "placeholder": "Enter Author Name 2",
          "iNote": ""
        }],
        AuthorName3: [{
          "name": "Author Name 3",
          "placeholder": "Enter Author Name 3",
          "iNote": ""
        }],
        Publisheraddress1: [{
          "name": "Publisher Address 1",
          "placeholder": "Enter Publisher Address 1",
          "iNote": ""
        }],
        Publisheraddress2: [{
          "name": "Publisher Address 2",
          "placeholder": "Enter Publisher Address 2",
          "iNote": ""
        }],
        PublisherCellNo: [{
          "name": "Publisher Cell No.",
          "placeholder": "Enter Publisher Cell No.",
          "iNote": ""
        }],
        VendorName: [{
          "name": "Vendor Name",
          "placeholder": "Enter Vendor Address",
          "iNote": ""
        }],
        VendorAddress: [{
          "name": "Vendor Address",
          "placeholder": "Enter Vendor Address",
          "iNote": ""
        }],
        VendorCellNo: [{
          "name": "Vendor Cell No.",
          "placeholder": "Enter Vendor Cell No.",
          "iNote": ""
        }],
        // LocationName: [{
        //   "name": "Location Name",
        //   "placeholder": "Enter Location Name",
        //   "iNote": ""
        // }],
        // FloorNo: [{
        //   "name": "Floor No.",
        //   "placeholder": "Enter Floor No.",
        //   "iNote": ""
        // }],
        // BuildingName: [{
        //   "name": "Building Name",
        //   "placeholder": "Enter Building Name",
        //   "iNote": ""
        // }],
        Shelfno: [{
          "name": "Shelf No.",
          "placeholder": "Enter Shelf No.",
          "iNote": ""
        }],
        RackNo: [{
          "name": "Rack No.",
          "placeholder": "Enter Rack No.",
          "iNote": ""
        }],
        Rowno: [{
          "name": "Row No.",
          "placeholder": "Enter Row No.",
          "iNote": ""
        }],
        // BookName: [{
        //   "name": "Book Name",
        //   "placeholder": "Enter BookName",
        //   "iNote": ""
        // }],
        BookNameBil: [{
          "name": "Book Name  Bil",
          "placeholder": "Enter Book Name Bil",
          "iNote": ""
        }],
        TranslatorAuthor: [{
          "name": "Translator Author",
          "placeholder": "Enter Translator Author",
          "iNote": ""
        }],
        ClassificationNo: [{
          "name": "Classification No.",
          "placeholder": "Enter Classification No.",
          "iNote": ""
        }],
        ISBN: [{
          "name": "ISBN",
          "placeholder": "Enter ISBN",
          "iNote": ""
        }],
        SearchKeys: [{
          "name": "Search Keys",
          "placeholder": "Enter Search Keys",
          "iNote": ""
        }],
        BookPrice: [{
          "name": "Book Price",
          "placeholder": "Enter Book Price",
          "iNote": ""
        }],
        BookDiscount: [{
          "name": "Book Discount",
          "placeholder": "Enter Book Discount",
          "iNote": ""
        }],
        NoOfCopy: [{
          "name": "No Of Copy",
          "placeholder": "Enter No Of Copy",
          "iNote": ""
        }],
        PageNos: [{
          "name": "Page Nos.",
          "placeholder": "Enter Page Nos.",
          "iNote": ""
        }],
        YearofPublishing: [{
          "name": "Year of Publishing",
          "placeholder": "Enter Year of Publishing",
          "iNote": ""
        }],
        VOLNO: [{
          "name": "VOL. NO.",
          "placeholder": "Enter VOL. NO.",
          "iNote": ""
        }],
        BookStatus: [{
          "name": "Book Status",
          "placeholder": "Enter Book Status",
          "iNote": ""
        }],
        Donated: [{
          "name": "Donated",
          "placeholder": "Enter Donated",
          "iNote": ""
        }],
        VendorBillNo: [{
          "name": "Vendor Bill No.",
          "placeholder": "Enter Vendor Bill No.",
          "iNote": ""
        }],
        BillDate: [{
          "name": "Bill Date",
          "placeholder": "Enter Bill Date",
          "iNote": ""
        }],
        IssueStatus: [{
          "name": "Issue Status",
          "placeholder": "Enter Issue Status",
          "iNote": ""
        }],
        AccessionNo: [{
          "name": "Accession No.",
          "placeholder": "Enter Accession No.",
          "iNote": ""
        }],
        BinCardNo: [{
          "name": "Bin Card No.",
          "placeholder": "Enter Bin Card No.",
          "iNote": ""
        }],
        BookReceivedDate: [{
          "name": "Book Received Date",
          "placeholder": "Enter Book Received Date",
          "iNote": ""
        }],
        LostFlag: [{
          "name": "Lost Flag",
          "placeholder": "Enter Lost Flag",
          "iNote": ""
        }],
        PenaltyAmount: [{
          "name": "Penalty Amount",
          "placeholder": "Enter Penalty Amount",
          "iNote": ""
        }],
        ExpiryDate: [{
          "name": "Expiry Date",
          "placeholder": "Enter Expiry Date",
          "iNote": ""
        }],
        BindingName: [{
          "name": "Binding Name",
          "placeholder": "Enter Binding Name",
          "iNote": ""
        }],
        // BookType: [{
        //   "name": "Book Type",
        //   "placeholder": "Enter Book Type ",
        //   "iNote": ""
        // }],
        // PublisherName: [{
        //   "name": "Publisher Name",
        //   "placeholder": "Enter Publisher Name  ",
        //   "iNote": ""
        // }],
        // BookName: [{
        //   "name": "Book Name",
        //   "placeholder": " Book Name  ",
        //   "iNote": ""
        // }],
        OrdinanceList: [{
          "name": "Ordinance List",
          "placeholder": "Ordinance List",
          "iNote": ""
        }],
        Language: [{
          "name": "Language",
          "placeholder": "Enter Language",
          "iNote": ""
        }],
        LibraryUserStatus: [{
          "name": "User Type",
          "placeholder": "User Type",
          "iNote": ""
        }],
        IssueBook: "Issue Book",
        PendingBook: "Pending Books",
        //IssueBook: [{
        //    "name": "Issue Book",
        //    "placeholder": "Enter Issue Book",
        //    "iNote": ""
        //}],
        // Course: [{
        //   "name": "Course Name",
        //   "placeholder": "Course Name",
        //   "iNote": ""
        // }],
        Available: [{
          "name": "Available",
          "placeholder": "Available",
          "iNote": ""
        }],
        BookCount: [{
          "name": "Book Count",
          "placeholder": "Book Count",
          "iNote": ""
        }],
        BranchCode: [{
          "name": "Branch Code",
          "placeholder": "Branch Code",
          "iNote": ""
        }],
        BranchLabel: [{
          "name": "Branch Label",
          "placeholder": "Branch Label",
          "iNote": ""
        }],
        SubjectCodeName: [{
          "name": " Subject Code & Name ",
          "placeholder": " Enter Subject Name",
          "iNote": ""
        }],
        SubjectLabel: [{
          "name": "Subject Label",
          "placeholder": "Subject Label",
          "iNote": ""
        }],
        ExamInstanceAndSeatNo: [{
          "name": "Exam Instance / Seat No",
          "placeholder": "Enter Exam Instance",
          "iNote": ""
        }],
        CertificateType: [{
          "name": "Certificate Type",
          "placeholder": "Certificate Type",
          "iNote": ""
        }],
        BirthDateInWords: [{
          "name": "Date of Birth (In Words)",
          "placeholder": "Birth Date In Words",
          "iNote": ""
        }],
        StudyProgress: [{
          "name": "Study Progress",
          "placeholder": "Study Progress",
          "iNote": ""
        }],
        Conduct: [{
          "name": "Conduct",
          "placeholder": "Conduct",
          "iNote": ""
        }],
        ReasonOfLeaving: [{
          "name": "Reason Of Leaving School",
          "placeholder": "ReasonOfLeaving",
          "iNote": ""
        }],
        // DateofLeaving: [{
        //   "name": "Date Of Leaving College",
        //   "placeholder": "DateOfLeavingCollege",
        //   "iNote": ""
        // }],

        BookAccessionName: [{
          "name": "Book Accession Series",
          "placeholder": " Enter Book Accession Series",
          "iNote": ""
        }],
        BookAccessionCode: [{
          "name": "Book Accession Code",
          "placeholder": " Enter Book Accession Code",
          "iNote": ""
        }],
        // BOS: [{
        //   "name": "BOS Name",
        //   "placeholder": " Enter BOS Name",
        //   "iNote": ""
        // }],
        NewAccessionNo: [{
          "name": "New Accession No.",
          "placeholder": "Enter New Accession No.",
          "iNote": ""
        }],
        ReceiptGroupName: [{
          "name": " Receipt Group Name",
          "placeholder": "Enter Receipt Group Name",
          "iNote": ""
        }],
        // SequenceNo: [{
        //   "name": " Sequence No. ",
        //   "placeholder": "Enter Sequence No.",
        //   "iNote": ""
        // }],

        CourseName: [{
          "name": " Course Name ",
          "placeholder": "Enter Course Name",
          "iNote": ""
        }],
        // BranchName: [{
        //   "name": " Branch Name ",
        //   "placeholder": "Enter Branch Name",
        //   "iNote": ""
        // }],
        // InwardType: [{
        //   "name": " Inward Type",
        //   "placeholder": "Enter Inward Type",
        //   "iNote": ""
        // }],
        TableName: [{
          "name": "Table Name",
          "placeholder": "Enter Table Name",
          "iNote": ""
        }],
        ClearData: "Clear Data",

        // MinMark: [{
        //   "name": "Minimum Mark ",
        //   "placeholder": "Enter Minimum Mark ",
        //   "iNote": ""
        // }],
        // MaxMark: [{
        //   "name": " Maximum Mark",
        //   "placeholder": "Enter Maximum Mark",
        //   "iNote": ""
        // }],
        // OrdinanceMark: [{
        //   "name": "Ordinance Mark",
        //   "placeholder": "Enter Ordinance Mark",
        //   "iNote": ""
        // }],
        // OrdinanceName: [{
        //   "name": "Ordinance Name",
        //   "placeholder": "Enter Ordinance Name",
        //   "iNote": ""
        // }],

        RegNoFrom: [{
          "name": "Reg No. From ",
          "placeholder": "Enter Reg No. From",
          "iNote": ""
        }],

        RegNoTo: [{
          "name": "Reg No. To",
          "placeholder": "Enter Reg No. To",
          "iNote": ""
        }],

        GeneratePRN: "Generate Reg. No",

        PhotopathStatus: [{
          "name": "Photopath Status",
          "placeholder": "Enter Photopath Status",
          "iNote": ""
        }],
        PrintType: [{
          "name": "Type",
          "placeholder": "Enter Print Type",
          "iNote": ""
        }],
        SearchClear: "New Search",

        //LibraryBookCount: "Total Book Count",

        //LibraryBookPrice: "Total Book Price ",

        //LibraryBookDetails: "Details",


        LibraryBookCount: [{
          "name": " Count (Click On Count For Details) ",
          "placeholder": "Count  (Click On Count For Details)",
          "iNote": ""
        }],
        LibraryBookPrice: [{
          "name": "Price",
          "placeholder": " Price",
          "iNote": ""
        }],
        LibraryBookDetails: [{
          "name": "Description",
          "placeholder": "Description",
          "iNote": ""
        }],

        YearName: [{
          "name": "Year ",
          "placeholder": "Year ",
          "iNote": ""
        }],

        LibraryDetail: [{
          "name": "Library Detail",
          "placeholder": "Enter Library Detail",
          "iNote": ""
        }],

        // Salutation: [{
        //   "name": "Salutation",
        //   "placeholder": "Enter Salutation",
        //   "iNote": ""
        // }],

        TotalPrice: [{
          "name": "Total Price ",
          "placeholder": "Enter Total Price",
          "iNote": ""
        }],
        //Added 09DEC2022 
        //Begin
        // ABCID: [{
        //   "name": "ABC ID",
        //   "placeholder": "Enter ABC ID",
        //   "iNote": ""
        // }],
        //End

        PrintedType: [{
          "name": "Report Printed Type",

        }],

        LibraryUserName: [{
          "name": "Library User Name",
          "placeholder": "Library User Name",

        }],

        LibraryUserType: [{
          "name": "Library User Type",
          "placeholder": "Library User Type",

        }],
        PerformanceCancel: [{
          "name": "Performance Cancel",
          "placeholder": "Performance Cancel",
          "iNote": ""
        }],

        PerformanceCancelStatus: [{
          "name": "Performance Cancel Status",
          "placeholder": "Performance Cancel Status",
          "iNote": ""
        }],
        UserBarcodeEntry: [{
          "name": " Student Library Entry",
          "placeholder": "Student Library Entry",
          "iNote": ""
        }],
        LibraryUserName1: [{
          "name": " Name",
          "placeholder": " Name",

        }],
        //end

        //Add For PHD 05 Oct 2023
        GuideAllocationStatus: [{
          "name": "Guide Allocated Status",
          "placeholder": "Guide Allocated Status",
          "iNote": ""
        }],
        PHDSubjectApprovalStatus: [{
          "name": " PHD Subject Approval Status",
          "placeholder": "PHD Subject Approval Status",
          "iNote": ""
        }],
        // GuideName: [{
        //   "name": "Guide Name",
        //   "placeholder": "Guide Name",
        //   "iNote": ""
        // }],
        PHDStudentWiseList: [{
          "name": "PHD Candidate List",
          "placeholder": "PHD Candidate List",
          "iNote": ""
        }],
        PHDStudentWithSubjectList: [{
          "name": "PHD Candidate with Subject List",
          "placeholder": "PHD Candidate with Subject List",
          "iNote": ""
        }],
        PHDStudentWithGuideList: [{
          "name": "PHD Candidate With Guide List",
          "placeholder": "PHD Candidate With Guide List",
          "iNote": ""
        }],
        //View: [{
        //    "name": "View",
        //    "placeholder": "View",
        //    "iNote": ""
        //}],
        SubjectApprovalRemark: [{
          "name": "Subject Approval Remark",
          "placeholder": "  Subject Approval Remark",
          "iNote": ""
        }],
        PHDSubjectApprovalDate: [{
          "name": " PHD Subject Approval Date",
          "placeholder": "PHD Subject Approval Date",
          "iNote": ""
        }],

        PHDSubjectName: [{
          "name": " PHD Subject Name ",
          "placeholder": " Enter PHD Subject Name",
          "iNote": ""
        }],
        Candidate: [{
          "name": "Candidate Name ",
          "placeholder": " Enter Candidate Name",
          "iNote": ""
        }],
        //Added 07 OCt 2023
        rptProgress: [{
          "name": "Progress Report",
          "iNote": ""
        }],
        rptSynopsis: [{
          "name": "Synopsis Report",
          "iNote": ""
        }],
        rptThesis: [{
          "name": "Thesis Report",
          "iNote": ""
        }],
        SynopsisApprovalStatus: [{
          "name": "Synopsis Approval Status",
          "iNote": ""
        }],
        SynopsisApprovalDatestr: [{
          "name": "Synopsis Approval Date",
          "iNote": ""
        }],
        SynopsisSubmitStatus: [{
          "name": " Synopsis Submit Status",
          "iNote": ""
        }],
        SynopsisSubmitDatestr: [{
          "name": " Synopsis Submit Date",
          "iNote": ""
        }],
        ThesisApprovalStatus: [{
          "name": "Thesis Approval Status",
          "iNote": ""
        }],
        ThesisApprovalDatestr: [{
          "name": "Thesis Thesis Approval Date",
          "iNote": ""
        }],
        ThessisSubmitStatus: [{
          "name": "Thessis Submit Status",
          "iNote": ""
        }],
        ProgressReportSubmitStatus: [{
          "name": "Progress Report Submit Status",
          "iNote": ""
        }],
        ProgressReportSubmitDatestr: [{
          "name": "Progress Report Submit Date",
          "iNote": ""
        }],
        PHDStudentSynopsisList: [{
          "name": "PHD Candidate Synopsis List",
          "placeholder": "PHD Candidate Synopsis List",
          "iNote": ""
        }],
        PHDStudentThesisList: [{
          "name": "PHD Candidate Thesis List",
          "placeholder": "PHD Candidate Thesis List",
          "iNote": ""
        }],
        PHDStudentProgressList: [{
          "name": "PHD Candidate Progress List",
          "placeholder": "PHD Candidate Progress List",
          "iNote": ""
        }],
        //end

        //Added for Faculty Module -->Previous Edcuation Details 06 Oct 2023 as per Mr.Uday Sir
        PreviousDegree: [{
          "name": "Previous Degree",
          "placeholder": "Enter Previous Degree",
          "iNote": ""
        }],
        NameofSchoolInstitute: [{
          "name": "Name of School/Institute",
          "placeholder": "Enter Name of School/Institute",
          "iNote": ""
        }],
        TotalOutof: [{
          "name": "Total Out of Marks",
          "placeholder": "Enter Total Out of Marks",
          "iNote": ""
        }],
        TotalObtainedMarks: [{
          "name": "Total Obtained Marks",
          "placeholder": "Enter Total Obtained Marks",
          "iNote": ""
        }],
        UniversityInstituteName: [{
          "name": "University/Institute Name",
          "placeholder": "Enter University/Institute Name",
          "iNote": ""
        }],
        SchoolInstituteUniversity: [{
          "name": "School/Institute/University",
          "placeholder": "School/Institute/University",
          "iNote": ""
        }],


        //end
        PeriodOfExp1: [{
          "name": "Experience(In Months)",
          "placeholder": "Enter Experience (In Months)",
          "iNote": ""
        }],

        //Added For JSPm Basic Fees Head Group Master 17 Oct 2023
        FeesHeadGroup: [{
          "name": "Fees Head Group Name",
          "placeholder": "Enter Fees Head Group Name",
          "iNote": ""
        }],
        //end

        ContentType: [{
          "name": "Content Type",
          "placeholder": "Select Content Type ",
          "iNote": ""
        }],

        // BookType: [{
        //   "name": "Book Type",
        //   "placeholder": "Enter Book Type ",
        //   "iNote": ""
        // }],

        Edition: [{
          "name": "Edition",
          "placeholder": "Enter Edition ",
          "iNote": ""
        }],

        EditorName: [{
          "name": "Editor Name",
          "placeholder": "Enter Editor Name",
          "iNote": ""
        }],

        NoofCoAuthor: [{
          "name": "No.Of Co-Author",
          "placeholder": "Enter No.Of Co-Author",
          "iNote": ""
        }],

        IsPeerReview: [{
          "name": "Is Peer Review ?",
          "placeholder": "Select Peer Review ",
          "iNote": ""
        }],

        ImpactFactor: [{
          "name": "Impact Factor",
          "placeholder": "Impact Factor",
          "iNote": ""
        }],

        ArticleChapterTitle: [{
          "name": "Article/ Chapter Title",
          "placeholder": "Enter Article/ Chapter Title",
          "iNote": ""
        }],

        ArticleChapterPage: [{
          "name": "Article/ Chapter Page",
          "placeholder": "Enter Article/ Chapter Page",
          "iNote": ""
        }],


        TypeOfBook: [{
          "name": "Type Of Book",
          "placeholder": "Enter Typ eOf Book",
          "iNote": ""
        }],

        ProjectTitle: [{
          "name": "Project Title",
          "placeholder": "Enter Project Title",
          "iNote": ""
        }],
        // Agency: [{
        //   "name": "Agency",
        //   "placeholder": "Enter Agency",
        //   "iNote": ""
        // }],
        ProjectInChargeName: [{
          "name": "Project In-Charge Name",
          "placeholder": "Enter Project In-Charge Name",
          "iNote": ""
        }],
        ProjectInchargeMobile: [{
          "name": "Project In-Charge Mobile",
          "placeholder": "Enter Project In-Charge Mobile",
          "iNote": ""
        }],
        ProjectInchargeEmail: [{
          "name": "Project In-Charge Email",
          "placeholder": "Enter Project In-Charge Email",
          "iNote": ""
        }],
        CoProjectInChargeName: [{
          "name": "Co Project In-Charge Name(s)(Comma Separated)",
          "placeholder": "Enter Co Project In-Charge Name",
          "iNote": ""
        }],
        CoProjectInChargeNameList: [{
          "name": "Co Project In-Charge Name",
          "placeholder": "Enter Co Project In-Charge Name",
          "iNote": ""
        }],
        Role: [{
          "name": "Role",
          "placeholder": "Enter Role",
          "iNote": ""
        }],
        GrantAmount: [{
          "name": "Grant/Amount Mobilized in(Rs. Lakh)",
          "placeholder": "Enter Grant/Amount Mobilized",
          "iNote": ""
        }],
        SanctionLetterNo: [{
          "name": "Sanction Letter No.",
          "placeholder": "Enter Sanction Letter No.",
          "iNote": ""
        }],
        SanctionLetterDate: [{
          "name": "Sanction Date",
          "placeholder": "Enter Sanction Date",
          "iNote": ""
        }],
        ProjectStatus: [{
          "name": "Project Status",
          "placeholder": "Enter Project Status",
          "iNote": ""
        }],
        ProjectFromDate: [{
          "name": "Project From Date",
          "placeholder": "Enter Project From Date",
          "iNote": ""
        }],
        ProjectToDate: [{
          "name": "Project To Date",
          "placeholder": "Enter Project To Date",
          "iNote": ""
        }],
        IsPolicyDocument: [{
          "name": "Is Policy Document Out Come?",
          "placeholder": "Enter Is Policy Document Out Come?",
          "iNote": ""
        }],
        PolicyDocumentRemark: [{
          "name": "Policy Document Details",
          "placeholder": "Enter Policy Document Details",
          "iNote": ""
        }],
        IsPatentOutcome: [{
          "name": "Is Patent As Outcome?",
          "placeholder": "Enter Is Patent As Outcome?",
          "iNote": ""
        }],
        PatentOutcomeRemark: [{
          "name": "Patent Detail (Enter Patent No, Patent Date)",
          "placeholder": "Enter Patent Detail (Enter Patent No, Patent Date)",
          "iNote": ""
        }],
        APIScore: [{
          "name": "API Score",
          "placeholder": "Enter API Score",
          "iNote": ""
        }],
        InvitedAs: [{
          "name": "Invited As",
          "placeholder": "Select Invited As",
          "iNote": ""
        }],
        PresentedIn: [{
          "name": "Presented In",
          "placeholder": "Select Presented In",
          "iNote": ""
        }],
        TitleOfLecture: [{
          "name": "Title of Lecture",
          "placeholder": "Enter Title of Lecture",
          "iNote": ""
        }],
        AcademicSession: [{
          "name": "Academic Session",
          "placeholder": "Enter Academic Session",
          "iNote": ""
        }],
        TitleOfConferenceSeminar: [{
          "name": "Title of Conference / Seminar",
          "placeholder": "Enter Title of Conference / Seminar",
          "iNote": ""
        }],
        // OrganizedBy: [{
        //   "name": "Organized By",
        //   "placeholder": "Enter Organized By",
        //   "iNote": ""
        // }],

        GuidanceType: [{
          "name": "Guidance Type",
          "placeholder": "Guidance Type",
          "iNote": ""
        }],
        NameofCandidate: [{
          "name": "Name of Candidate",
          "placeholder": "Name of Candidate",
          "iNote": ""
        }],
        NameofUniversity: [{
          "name": "Name of University",
          "placeholder": "Name of University",
          "iNote": ""
        }],

        TitleofThesis: [{
          "name": "Title of Thesis",
          "placeholder": "Title of Thesis",
          "iNote": ""
        }],
        ThesisStatus: [{
          "name": "Thesis Status",
          "placeholder": "Thesis Status",
          "iNote": ""
        }],
        DegreeAwarded: [{
          "name": "Degree Awarded",
          "placeholder": "Degree Awarded",
          "iNote": ""
        }],
        DateOfAwarded: [{
          "name": "Date Of Award",
          "placeholder": "Date Of Award",
          "iNote": ""
        }],


        //Added For Research Paper Published 30Oct2023
        PublishedType: [{
          "name": "Published Type",
          "placeholder": "Select Published Type",
          "iNote": ""
        }],
        PublishedIN: [{
          "name": "Published In",
          "placeholder": "select Published In",
          "iNote": ""
        }],
        PublishedDate: [{
          "name": "Published Date",
          "placeholder": "select Published Date",
          "iNote": ""
        }],
        JournalName: [{
          "name": " Journal Name",
          "placeholder": "Enter  Journal Name",
          "iNote": ""
        }],
        Journaltitle: [{
          "name": " Journal Details",
          "placeholder": "Enter  Journal Details",
          "iNote": ""
        }],
        ConferenceSeminartitle: [{
          "name": " Conference / Seminar Details",
          "placeholder": "Enter  Conference/Seminar  Details",
          "iNote": ""
        }],
        JournalVolume: [{
          "name": " Journal Volume",
          "placeholder": "Enter  Journal Volume",
          "iNote": ""
        }],
        JournalAuthority: [{
          "name": " Journal Authority",
          "placeholder": "Enter  Journal Authority",
          "iNote": ""
        }],
        NoOfCoAuthor: [{
          "name": " No Of Co-Author",
          "placeholder": "Enter No Of Co-Author",
          "iNote": ""
        }],
        PageNOFrom: [{
          "name": " Page No From",
          "placeholder": "Enter Page No From",
          "iNote": ""
        }],
        PageNOTO: [{
          "name": " Page No To",
          "placeholder": "Enter Page No To",
          "iNote": ""
        }],

        ConferenceSeminar: [{
          "name": "Conference / Seminar Name",
          "placeholder": "Enter Conference / Seminar Name",
          "iNote": ""
        }],
        ConferenceSeminarDeatils: [{
          "name": " Conference /Seminar Details",
          "placeholder": "Enter Conference/Seminar Details",
          "iNote": ""
        }],
        ConferenceSeminarOrganiser: [{
          "name": " Conference / Seminar Organiser",
          "placeholder": "Enter Conference / Seminar Organiser",
          "iNote": ""
        }],
        // ImpactFactor: [{
        //   "name": " Impact Factor",
        //   "placeholder": "Enter Impact Factor",
        //   "iNote": ""
        // }],
        // IsPeerReview: [{
        //   "name": " Is Peer Review?",
        //   "placeholder": "Select Is Peer Review",
        //   "iNote": ""
        // }],
        // PublishedDate: [{
        //   "name": "Published Date",
        //   "placeholder": "Select Published Date",
        //   "iNote": ""
        // }],

        PresentedTab: [{
          "name": "Presented ",
          //"placeholder": "Select Presented In",
          "iNote": ""
        }],


        //end

        DeleteAll: "Delete All",

        ApproveLetterNoForPG: [{
          "name": "Approved Letter No.",
          "placeholder": "Enter Approved Letter No.",
          "iNote": ""
        }],


        //Added For JSPM MIS 24 NOV 2023
        // Name1: "Name",
        // TeachingScheme: "Teaching Scheme",
        // Credits: "Credits",

        // Compulsory: [{
        //   "name": "Compulsory",
        //   "placeholder": "Enter Compulsory Subject(s)",
        //   "iNote": ""
        // }],



        // AccessNoWise: [{
        //   "name": "Access No Wise",
        //   "placeholder": "",
        //   "iNote": ""
        // }],
        // Semesterwise: [{
        //   "name": "Semester Wise",
        //   "placeholder": "",
        //   "iNote": ""
        // }],

        // UniversityNameInstitute: [{
        //   "name": "University/Institute Name ",
        //   "placeholder": "Enter University/Institute Name",
        //   "iNote": ""
        // }],

        // UniversityNameInstituteCity: [{
        //   "name": "University/Institute City ",
        //   "placeholder": "Enter University/Institute City",
        //   "iNote": ""
        // }],
        // DiplomaFlag: [{
        //   "name": "Apply For Diploma",
        //   "placeholder": "Enter Apply For Diploma",
        //   "iNote": ""
        // }],
        OtherUniversity: [{
          "name": "Other University Student",
          "placeholder": " ",
          "iNote": ""
        }],
        // ManagementFlag: [{
        //   "name": "Apply For Management",
        //   "placeholder": "Enter Apply For Management",
        //   "iNote": ""
        // }],

        // SchoolCollegeUniversity: [{
        //   "name": "School/College/University",
        //   "placeholder": "School/College/University",
        //   "iNote": ""
        // }],

        // PublishON: [{
        //   "name": "Publish On",
        //   "placeholder": "Select Publish On",
        //   "iNote": ""
        // }],
        weightage: [{
          "name": " weightage",
          "placeholder": "Enter Marks weightage",
          "iNote": ""
        }],

        SubjectCreditsType: [{
          "name": "Subject /Credits Type",
          "placeholder": "Select Subject /Credits Type",
          "iNote": ""
        }],

        Subjectwise: [{
          "name": "Subject Wise",
          "placeholder": "Select Subject Wise",
          "iNote": ""
        }],
        Creditswise: [{
          "name": "Credits Wise",
          "placeholder": "Select Credits Wise",
          "iNote": ""
        }],
        // NotApproved: [{
        //   "name": "Not Approved",
        //   "placeholder": "Not Approved",
        //   "iNote": ""
        // }],
        PurchasedYear: [{
          "name": "Purchased Year",
          "placeholder": "Purchased Year",
          "iNote": ""
        }],
        TotalBookCount: [{
          "name": " Book Count",
          "placeholder": " Book Count",
          "iNote": ""
        }],
        TotalBookCost: [{
          "name": " Book Cost",
          "placeholder": " Book Cost",
          "iNote": ""

        }],
        TotalBooks: [{
          "name": "Total Books ",
          "placeholder": "Total Books ",
          "iNote": ""
        }],
        TotalCost: [{
          "name": "Total Cost",
          "placeholder": "Total Cost",
          "iNote": ""

        }],
        BookCategorywiseDetails: [{
          "name": "Book Categorywise Details",
          "placeholder": "Book Categorywise Details",
          "iNote": ""

        }],
        BookCategory: [{
          "name": "Book Category",
          "placeholder": "Book Category",
          "iNote": ""

        }],
        SubjectwiseDetails: [{
          "name": "Subjectwise Details",
          "placeholder": "Subjectwise Details",
          "iNote": ""

        }],
        BookDetails: [{
          "name": "Book Details",
          "placeholder": "Book Details",
          "iNote": ""

        }],

        Author: [{
          "name": "Author",
          "placeholder": "Enter Author",
          "iNote": ""
        }],
        OtherAuthorName: [{
          "name": "Other Author",
          "placeholder": "Enter Other Author Name",
          "iNote": ""

        }],
        Translator: [{
          "name": "Translator",
          "placeholder": "Enter Translator",
          "iNote": ""

        }],
        Publisher: [{
          "name": "Publisher",
          "placeholder": "Enter Publisher",
          "iNote": ""

        }],
        PublishedYear: [{
          "name": "Published Year",
          "placeholder": "Enter Published Year",
          "iNote": ""

        }],

        ClassficationNo: [{
          "name": "Classfication No.",
          "placeholder": "Enter Classfication No.",
          "iNote": ""

        }],

        BindingType: [{
          "name": "Binding Type",
          "placeholder": "Enter Binding Type",
          "iNote": ""

        }],
        NoOfPage: [{
          "name": "No.Of Page",
          "placeholder": "Enter No.Of Page",
          "iNote": ""

        }],

        Vendor: [{
          "name": "Vendor",
          "placeholder": "Enter Vendor",
          "iNote": ""

        }],

        PurchasedDate: [{
          "name": "Purchased Date",
          "placeholder": "Enter Purchased Date",
          "iNote": ""

        }],

        PurchasedYearWise: [{
          "name": "Purchased Year Wise",
          "placeholder": "Enter Purchased Year Wise",
          "iNote": ""

        }],

        BookTypeWise: [{
          "name": " Book Type Wise",
          "placeholder": "Enter Book Type Wise",
          "iNote": ""

        }],

        //end
        //end
        IsItRelatedToTeacher: [{
          "name": "Is it related to Teacher ?",
          "placeholder": "Select Option ",
          "iNote": ""
        }],

        QuestionPaperType: [{
          "name": "Question Paper Type",
          "placeholder": "Select Question Paper Type",
          "iNote": ""
        }],

        FeedbackName: [{
          "name": "Questionnaire Name",  //Feedback Name
          "placeholder": "Enter Questionnaire Name", //Enter Feedback Name
          "iNote": ""
        }],

        IsItRelatedToNAAC: [{
          "name": "Is it related to NAAC ?",
          "placeholder": "Select Option ",
          "iNote": ""
        }],


        SubCategoryName: [{
          "name": "Sub Category Name ",
          "placeholder": "Sub Category Name ",
          "iNote": ""
        }],

        WithLoginCred: [{
          "name": "With Login Credential",
          "placeholder": "With Login Credential",
          "iNote": ""
        }],
        WithoutLoginCred: [{
          "name": "Without Login Credential",
          "placeholder": "Without Login Credential",
          "iNote": ""
        }],

        FeedbackSubCategory: [{
          "name": "Feedback Sub Category",
          "placeholder": "Enter Feedback Sub Category",
          "iNote": ""
        }],


        AnswerOptionsDetails: [{
          "name": "Answer Options Guidelines",
          "placeholder": "Enter Answer Options Guidelines",
          "iNote": ""
        }],

        RelatedToTeacher: [{
          //"name": "Related To Teacher",
          //"placeholder": "Select Related To Teacher",
          //"iNote": ""
          // "name": "About Teaching ",
          //  "placeholder": "Select About Teaching",

          "name": "About Faculty ",
          "placeholder": "Select About Faculty",
          "iNote": ""
        }],

        TargetAudiance: [{
          "name": "Target Audiance",
          "placeholder": "Target Audiance",
          "iNote": ""
        }],

        Samples: [{
          //"name": "Samples",
          //"placeholder": "Samples",
          //"iNote": ""

          "name": "Attented",
          "placeholder": "Attented",
          "iNote": ""
        }],

        Coverage: [{
          "name": "Coverage %",
          "placeholder": "Coverage % ",
          "iNote": ""
        }],


        NAACRelated: [{
          "name": "NAAC Related",
          "placeholder": "NAAC Related  ",
          "iNote": ""
        }],

        CategorywiseCount: [{
          "name": "Categorywise Count",
          "placeholder": "CategorywiseCount  ",
          "iNote": ""
        }],


        QuestionaryName: [{
          "name": "Questionnaire Name",
          "placeholder": "Enter Questionnaire Name",
          "iNote": ""
        }],


        QuestionnaireWise: [{
          "name": "Questionnaire Wise",
          "placeholder": "Select Questionnaire Wise",
          "iNote": ""
        }],

        CategoryWiseFaculty: [{
          "name": " Category Wise",
          "placeholder": "Select Category Wise",
          "iNote": ""
        }],

        Option1: [{
          "name": " Response-1",
          "placeholder": "Response-1",
          "iNote": ""
        }],
        Option2: [{
          "name": " Response-2",
          "placeholder": "Response-2 ",
          "iNote": ""
        }],
        Option3: [{
          "name": " Response-3",
          "placeholder": "Response-3",
          "iNote": ""
        }],
        Option4: [{
          "name": " Response-4",
          "placeholder": "Response-4",
          "iNote": ""
        }],
        Option5: [{
          "name": " Response-5",
          "placeholder": "Response-5",
          "iNote": ""
        }],
        MaxSeatNo: [{
          "name": "Max. Seat No",
          "placeholder": "Enter Max. Seat No",
          "iNote": ""
        }],

        UsedorNotUsed: [{
          "name": " Used/Not Used",
          "placeholder": "Select Used/Not Used",
          "iNote": ""
        }],
        ExaminerCount: [{
          "name": " Examiner Count",
          "placeholder": "Select Examiner Count",
          "iNote": ""
        }],


        // TRANSPORT MODULE LABLE

        VehicleRegistrationNo: [{
          "name": " Vehicle Registration No.",
          "placeholder": "Enter Vehicle Registration No.",
          "iNote": ""

        }],

        RegistrationDate: [{
          "name": " Registration Date",
          "placeholder": "Select Registration Date",
          "iNote": ""

        }],



        ModelName: [{
          "name": " Model Name",
          "placeholder": "Enter Model Name",
          "iNote": ""

        }],

        ModelNo: [{
          "name": " Model No.",
          "placeholder": "Enter Model No.",
          "iNote": ""

        }],
        ChessisNo: [{
          "name": " Chessis No.",
          "placeholder": "Enter Chessis No.",
          "iNote": ""

        }],

        Company: [{
          "name": " Company",
          "placeholder": "Enter Company",
          "iNote": ""

        }],
        FuelType: [{
          "name": " Fuel Type",
          "placeholder": "Enter Fuel Type",
          "iNote": ""

        }],

        RegistrationPeriod: [{
          "name": " Registration Period",
          "placeholder": "Select Registration Period",
          "iNote": ""

        }],

        SeatingCapacity: [{
          "name": " Seating Capacity",
          "placeholder": "Enter Seating Capacity",
          "iNote": ""

        }],
        InsuranceNo: [{
          "name": " Insurance No.",
          "placeholder": "Enter Insurance No.",
          "iNote": ""

        }],
        InsuranceFrom: [{
          "name": " Insurance From",
          "placeholder": "Select Insurance From",
          "iNote": ""

        }],
        InsuranceTo: [{
          "name": " Insurance Valid UpTo",
          "placeholder": "Select Insurance To",
          "iNote": ""

        }],
        PUCNo: [{
          "name": " PUC No.",
          "placeholder": "Enter PUC No.",
          "iNote": ""

        }],
        PUCFrom: [{
          "name": " PUC From",
          "placeholder": "Select PUC From",
          "iNote": ""

        }],
        PUCTo: [{
          "name": " PUC Valid UpTo",
          "placeholder": "Select PUC To",
          "iNote": ""

        }],
        StartPoint: [{
          "name": " Start Point",
          "placeholder": "Enter Start Point",
          "iNote": ""

        }],
        EndPoint: [{
          "name": " End Point",
          "placeholder": "Enter End Point",
          "iNote": ""

        }],
        RouteName: [{
          "name": " Route Name",
          "placeholder": "Enter Route Name",
          "iNote": ""

        }],
        RouteNo: [{
          "name": " Route No",
          "placeholder": "Enter Route No",
          "iNote": ""

        }],
        RouteDistance: [{
          "name": " Route Distance(in KM)",
          "placeholder": "Enter Route Distance",
          "iNote": ""

        }],


        DriverName: [{
          "name": " Driver Name",
          "placeholder": "Enter Driver Name",
          "iNote": ""

        }],

        Age: [{
          "name": " Age",
          "placeholder": "Enter Age",
          "iNote": ""

        }],
        LicenseNo: [{
          "name": " License No.",
          "placeholder": "Enter License No.",
          "iNote": ""

        }],
        LicenseValidUpTo: [{
          "name": " License Valid Up To",
          "placeholder": "Enter License Valid Up To",
          "iNote": ""

        }],
        EmploymentStatus: [{
          "name": " Employment Status",
          "placeholder": "Select Employment Status",
          "iNote": ""

        }],


        StopName: [{
          "name": " Stop Name",
          "placeholder": "Enter Stop Name",
          "iNote": ""

        }],

        StopNo: [{
          "name": "  Stop No.",
          "placeholder": "Enter Stop No.",
          "iNote": ""

        }],

        StopDistance: [{
          "name": " Stop Distance(in KM)",
          "placeholder": "Enter Stop Distance",
          "iNote": ""

        }],


        RouteCharges: [{
          "name": "  Stop Charges(In Rupees)",
          "placeholder": "Enter Stop Charges",
          "iNote": ""

        }],

        TripNo: [{
          "name": " Trip No",
          "placeholder": "Enter Trip No",
          "iNote": ""

        }],
        VehicleNo: [{
          "name": " Vehicle No.",
          "placeholder": "Enter Vehicle No.",
          "iNote": ""

        }],
        WeekDays: [{
          "name": " Week Days",
          "placeholder": "Enter Week Days",
          "iNote": ""

        }],
        AttendentName: [{
          "name": " Attendant Name",
          "placeholder": "Enter Attendant Name",
          "iNote": ""

        }],
        AttendentMobileNo: [{
          "name": " Attendant Mobile No",
          "placeholder": "Enter Attendant Mobile No.",
          "iNote": ""

        }],
        Driver: [{
          "name": " Driver ",
          "placeholder": "Select Driver",
          "iNote": ""

        }],

        RegistrationFrom: [{
          "name": " Registration From",
          "placeholder": "Select Registration From",
          "iNote": ""

        }],

        RegistrationTo: [{
          "name": " Registration Valid UpTo",
          "placeholder": "Select Registration To",
          "iNote": ""

        }],
        IsEmailSend: [{
          "name": " Is Mail Send?",
          "placeholder": "Select Is Mail Send",
          "iNote": ""

        }],
        IsSMSSend: [{
          "name": " Is SMS Send?",
          "placeholder": "Select Is SMS Send",
          "iNote": ""

        }],
        IsWhatsAppMessageSend: [{
          "name": " Is WhatsApp Message Send?",
          "placeholder": "Select Is WhatsApp Message Send",
          "iNote": ""

        }],


        TypeShortName: [{
          "name": "Type Short Name",
          "placeholder": "Enter Type Short Name",
          "iNote": ""
        }],

        Parking: [{
          "name": "Parking",
          "placeholder": "Enter Parking",
          "iNote": ""
        }],

        TrainingDescription: [{
          "name": "Training Description",
          "placeholder": "Enter Training Description",
          "iNote": ""
        }],


        TrainingVenue: [{
          "name": "Training Venue",
          "placeholder": "Enter Training Venue",
          "iNote": ""
        }],

        StudentCapacity: [{
          "name": "Student Capacity",
          "placeholder": "Enter Student Capacity",
          "iNote": ""
        }],


        ContactPersonMobileNo: [{
          "name": "Contact Person Mobile No.",
          "placeholder": "Enter Contact Person Mobile No.",
          "iNote": ""
        }],


        TrainingStartDate: [{
          "name": "Training Start Date",
          "placeholder": "Select Training Start Date",
          "iNote": ""
        }],

        TrainingEndDate: [{
          "name": "Training End Date",
          "placeholder": "Select Training End Date",
          "iNote": ""
        }],

        // ApplicationStartDate: [{
        //   "name": "Application Start Date",
        //   "placeholder": "Select  Application Start Date",
        //   "iNote": ""
        // }],

        // ApplicationEndDate: [{
        //   "name": "Application End Date",
        //   "placeholder": "Select  Application End Date",
        //   "iNote": ""
        // }],


        TrainingInfo: [{
          "name": "Training Info",
          "placeholder": "Select Training Info",
          "iNote": ""
        }],


        Questionnaire: [{
          "name": "Questionnaire ",
          "placeholder": "Enter Questionnaire",
          "iNote": ""
        }],
        SDCalculation: "SD Calculation",
        GradeDataPrep: "Grade Data Prepration",
        GradeChartPrep: "Grade Chart Prepration",
        //SDCalculation: [{
        //    "name": "SD Calculation ",
        //    "placeholder": "SD Calculation",
        //    "iNote": ""
        //}],

        OpenElectiveApplicable: [{
          "name": "Open Elective Applicable",
          "placeholder": "Enter Open Elective Applicable",
          "iNote": ""
        }],


        IsItRelatedToFaculty: [{
          "name": "Is it related to Faculty ?",
          "placeholder": "Select Option ",
          "iNote": ""
        }],

        SDValue: [{
          "name": "SD value ",
          "placeholder": "SD value",
          "iNote": ""
        }],

        K7: [{
          "name": "K7",
          "placeholder": "K7",
          "iNote": ""
        }],

        C: [{
          "name": "C",
          "placeholder": "C",
          "iNote": ""
        }],

        AverageMarks: [{
          "name": " Mean Marks ",
          "placeholder": " Mean Marks ",
          "iNote": ""
        }],

        CalculateCount: "Calculate Count",

        GradePoint: [{
          "name": "Grade Point",
          "placeholder": "Enter Grade Point ",
          "iNote": ""
        }],
        BaseGrade: [{
          "name": "Base Grade",
          "placeholder": " ",
          "iNote": ""
        }],
        FacultyGradeMaxMarks: [{
          "name": "Faculty Grade Max Marks",
          "placeholder": "Enter Faculty Grade Max Marks",
          "iNote": ""
        }],
        FacultyGradeMinMarks: [{
          "name": "Faculty Grade Min Marks",
          "placeholder": "Enter Faculty Grade Min Marks",
          "iNote": ""
        }],
        FacultyStudentCount: [{
          "name": "Faculty Student Count",
          "placeholder": "Enter Faculty Student Count",
          "iNote": ""
        }],


        GMGradeMaxMarks: [{
          "name": "Moderated Grade Max Marks",
          "placeholder": "Enter Faculty Grade Max Marks",
          "iNote": ""
        }],
        GMGradeMinMarks: [{
          "name": "Moderated Grade Min Marks",
          "placeholder": "Enter Faculty Grade Min Marks",
          "iNote": ""
        }],
        GMStudentCount: [{
          "name": "Moderated Grade Student Count",
          "placeholder": "Enter Faculty Student Count",
          "iNote": ""
        }],

        //Changes
        OwnerType: [{
          "name": "Owner Type",
          "placeholder": "Enter Owner Type",
          "iNote": ""
        }],

        OwnerName: [{
          "name": "Owner Name",
          "placeholder": "Enter Owner Name",
          "iNote": ""
        }],

        //For Transport Visit Request 
        VisiterName: [{
          "name": "Visiter Name",
          "placeholder": "Enter Visiter Name",
          "iNote": ""
        }],
        VisiteLocation: [{
          "name": "Visite Location",
          "placeholder": "Enter Visite Location",
          "iNote": ""
        }],
        VisitePurpose: [{
          "name": "Visite Purpose",
          "placeholder": "Enter Visite Purpose",
          "iNote": ""
        }],
        NoofVisitors: [{
          "name": "No of Visitors",
          "placeholder": "Enter No of Visitors",
          "iNote": ""
        }],
        ChooseVehicleType: [{
          "name": "Choose Vehicle Type",
          "placeholder": "Enter Vehicle Type",
          "iNote": ""
        }],
        VisitApproved: [{
          "name": "Visit Approved/Reject",
          "placeholder": "Enter Visit Approved",
          "iNote": ""
        }],
        VisiterMobileNo: [{
          "name": "Visiter Mobile No",
          "placeholder": "Enter Mobile No",
          "iNote": ""
        }],
        VisiterPassenger: [{
          "name": "No of Passenger",
          "placeholder": "Enter No of Passenger",
          "iNote": ""
        }],
        VehicleStartReading: [{
          "name": "Vehicle Start Reading (KM)",
          "placeholder": "Enter Vehicle Start Reading",
          "iNote": ""
        }],
        VehicleEndReading: [{
          "name": "Vehicle End Reading (KM)",
          "placeholder": "Enter Vehicle End Reading",
          "iNote": ""
        }],
        AdvancePayment: [{
          "name": "Advance Payment (Rs)",
          "placeholder": "Enter Advance Payment",
          "iNote": ""
        }],
        TripStatus: [{
          "name": "Trip Status",
          "placeholder": "Enter Trip Status",
          "iNote": ""
        }],
        FuelCharges: [{
          "name": "Fuel Charges",
          "placeholder": "Enter Fuel Charges",
          "iNote": ""
        }],
        TollCharges: [{
          "name": "Toll Charges",
          "placeholder": "Enter Toll Charges",
          "iNote": ""
        }],
        DriverAllowance: [{
          "name": "Driver Allowance",
          "placeholder": "Enter Driver Allowance",
          "iNote": ""
        }],

        //Add languagelable for Placement Compnay Requirement Details

        MaximumMarksForGroup: [{
          "name": "Group Discussion Max. Marks",
          "placeholder": "Enter Group Discussion Max. Marks",
          "iNote": ""
        }],
        MaximumMarksForTechnical: [{
          "name": "Technical Interview Max. Marks",
          "placeholder": "Enter Technical Interview Max. Marks",
          "iNote": ""
        }],
        MaximumMarksForHR: [{
          "name": "HR Interview Max. Marks",
          "placeholder": "Enter HR Interview Max. Marks",
          "iNote": ""
        }],
        Trip: [{
          "name": "Trip",
          "placeholder": "Enter Trip",
          "iNote": ""
        }],


        AcademicInstanceSelection: [{
          "name": "Academic Instance",
          "placeholder": "Academic Instance",
          "iNote": ""
        }],

        ExamInstanceSelection: [{
          "name": "Exam Instance",
          "placeholder": "Exam Instance",
          "iNote": ""

        }],

        ConvocationInstanceSelection: [{
          "name": "Convocation Instance",
          "placeholder": "Convocation Instance",
          "iNote": ""
        }],

        LateFeesEndDate: [{
          "name": "Late Fees End Date",
          "placeholder": "Select Late Fees End Date",
          "iNote": ""
        }],

        SuperLateFeesEndDate: [{
          "name": "Super Late Fees End Date",
          "placeholder": "Select Super Late Fees End Date",
          "iNote": ""
        }],

        ViewName: [{
          "name": "View Name",
          "placeholder": "",
          "iNote": ""
        }],

        ReferredBy: [{
          "name": "Referred By",
          "placeholder": "Enter Referred By",
          "iNote": ""
        }],
        OnlyRegistered: "Only Registered List",

        //Added FOr CET Exam Details 02 May 2024
        CETExam: [{
          "name": "Entrance Exam",
          "placeholder": "Enter Entrance Exam Name",
          "iNote": ""
        }],
        OtherCETExam: [{
          "name": "Other CET Exam",
          "placeholder": "Enter Other CET Exam",
          "iNote": ""
        }],
        CETApplicationNo: [{
          "name": "CET Application No",
          "placeholder": "Enter CET Application No",
          "iNote": ""
        }],
        PassedResult: [{
          "name": "Result Status",
          "placeholder": "Select Result Status",
          "iNote": ""
        }],
        //end 02 May2024

        //Added For General Fee Register  08 May 2024
        // Cashier: [{
        //   "name": "Cashier",
        //   "placeholder": "Cashier",
        //   "iNote": ""
        // }],

        //End 08 May 2024

        ApplicationNos: [{
          "name": "Application No.",
          "placeholder": "Enter Application No.",
          "iNote": ""
        }],
        TCDate: [{
          "name": "TC Date",
          "placeholder": "Select TC Date",
          "iNote": ""
        }],
        MigrateUniversity: [{
          "name": " Migrate University",
          "placeholder": "Enter Migrate University",
          "iNote": ""
        }],
        OtherRemark: [{
          "name": "Other Remark",
          "placeholder": "Enter Other Remark",
          "iNote": ""
        }],
        ExamRemark: [{
          "name": "Exam Remark",
          "placeholder": "Enter Exam Remark",
          "iNote": ""
        }],
        HallTicketView: [{
          "name": "Hall Ticket View",
          "placeholder": "Enter Hall Ticket View",
          "iNote": ""
        }],
        MarkEntryNo: [{
          "name": "Mark Entry No",
          "placeholder": "Enter Mark Entry No",
          "iNote": ""
        }],
        //Added For BasicCoures NEP Course Flag @23May2024
        NEPCourseFlag: [{
          "name": "NEP Course Applicable",
          "placeholder": "Select NEP Course Applicable",
          "iNote": ""
        }],

        //end
        //Added For LCTC  @24May2024
        ReasonForBonafide: [{
          "name": "Reason (Enter Comments) ",
          "placeholder": "Enter Reason of Bonafide",
          "iNote": ""
        }],
        TermFrom: [{
          "name": "Term From",
          "placeholder": "Enter Term From",
          "iNote": ""
        }],
        TermTo: [{
          "name": "Term To",
          "placeholder": "Enter Term To",
          "iNote": ""
        }],
        CourseOfInstruction: [{
          "name": "Course Of Instruction (Valuntary Subjects / Group Of Subjects )",
          "placeholder": "Enter Course Of Instruction (Valuntary Subjects / Group Of Subjects )",
          "iNote": ""
        }],
        BookedForExam: [{
          "name": "Booking For Exam Subject",
          "placeholder": "Booking For Exam  Subject",
          "iNote": ""
        }],
        //end

        AdmitedYear: [{
          "name": "Admited Year",
          "placeholder": "Select Admited Year",
          "iNote": ""
        }],

        DirectSecondYearApplicable: [{
          "name": "Direct Second Year Applicable",
          "placeholder": "Direct Second Year Applicable",
          "iNote": ""
        }],

        UserStatus: [{
          "name": "User Status",
          "placeholder": "User Status",
          "iNote": ""
        }],

        CGPAFrom: [{
          "name": "CGPA From",
          "placeholder": "Enter CGPA From",
          "iNote": ""
        }],
        CGPATo: [{
          "name": "CGPA To",
          "placeholder": "Enter CGPA To",
          "iNote": ""
        }],
        RejectedDate: [{
          "name": "Reject Date",
          "placeholder": "Select Reject Date",
          "iNote": ""
        }],
        DailyTotal: [{
          "name": "Daily Total",
          "placeholder": "Enter Daily Total",
          "iNote": ""
        }],
        // HostelType: [{
        //   "name": "Hostel Type",
        //   "placeholder": "Enter Hostel Type",
        //   "iNote": ""
        // }],
        // DocumentName: [{
        //   "name": "Document Name",
        //   "placeholder": "Enter Document Name",
        //   "iNote": ""
        // }],
        // Year: [{
        //   "name": "Year",
        //   "placeholder": "Year",
        //   "iNote": ""
        // }],
        FeeConcessionType: [{
          "name": "Supernumerary Seat Type",
          "placeholder": "Supernumerary Seat Type",
          "iNote": ""
        }],
        Income: [{
          "name": "Annual Income",
          "placeholder": "Annual Income",
          "iNote": ""
        }],
        GeneralMeritNo: [{
          "name": "Merit No",
          "placeholder": "Merit No",
          "iNote": ""
        }],
        // University: [{
        //   "name": "University",
        //   "placeholder": "University",
        //   "iNote": ""
        // }],
        Percentile: [{
          "name": "Percentile",
          "placeholder": "Percentile",
          "iNote": ""
        }],
        AllotmentDocument: [{
          "name": "Allotment Document",
          "placeholder": "Allotment Document",
          "iNote": ""
        }],
        IncomeDocument: [{
          "name": "Income Document",
          "placeholder": "Income Document",
          "iNote": ""
        }],


        // MinGroupCredits: [{
        //   "name": "Min. Group Cr.",
        //   "placeholder": "Enter Minimum Group Cr.",
        //   "iNote": ""
        // }],
        // MaxGroupCredits: [{
        //   "name": "Max. Group Cr.",
        //   "placeholder": "Enter Maximum Group Cr.",
        //   "iNote": ""
        // }],
        // StudentType: [{
        //   "name": "Student Type",
        //   "placeholder": "Enter Student Type",
        //   "iNote": ""
        // }],
        PaidType: [{
          "name": "Payment Type",
          "placeholder": "Select Payment Type",
          "iNote": ""
        }],

        FeeType: [{
          "name": "Fee Type",
          "placeholder": "Select Fee Type",
          "iNote": ""
        }],
        // ExaminerName: [{
        //   "name": "Examiner Name",
        //   "placeholder": "Enter Faculty Name",
        //   "iNote": ""
        // }],

        // ViewDocument: [{
        //   "name": "View Document",
        //   "placeholder": "",
        //   "iNote": ""
        // }],

        PresentSTudentType: [{
          "name": "Student Status",
          "placeholder": "Select Student Status",
          "iNote": ""
        }],
        SeatType: [{
          "name": "Seat Type",
          "placeholder": "Select Seat Type",
          "iNote": ""
        }],
        ThOrPrFlag: [{
          "name": "Is it related General/Theory/Practical ?",
          "placeholder": "Select Option ",
          "iNote": ""
        }],
        BundalNo: [{
          "name": "Bundal No",
          "placeholder": "Enter Bundal No ",
          "iNote": ""
        }],
        BundalName: [{
          "name": "Bundal Name",
          "placeholder": "Enter Bundal Name ",
          "iNote": ""
        }],
        Count: [{
          "name": "Count",
          "placeholder": "Enter Count ",
          "iNote": ""
        }],
        // Add: "Add",
        // IssueDate: [{
        //   "name": "Issue Date",
        //   "placeholder": "Enter Issue Date ",
        //   "iNote": ""
        // }],
        // ReceiptDate: [{
        //   "name": "Receipt Date",
        //   "placeholder": "Enter Receipt Date ",
        //   "iNote": ""
        // }],
        ReceiptExpDate: [{
          "name": "Receipt ExpDate",
          "placeholder": "Enter Receipt ExpDate ",
          "iNote": ""
        }],
        Receiptby: [{
          "name": "Receipt by",
          "placeholder": "Enter Receipt by ",
          "iNote": ""
        }],
        PaidDetails: [{
          "name": "Paid Details",
          "placeholder": "Enter Paid Details",
          "iNote": ""
        }],
        PaidStatus: [{
          "name": "Paid Status",
          "placeholder": "Select Paid Status",
          "iNote": ""
        }],
        // BillDate: [{
        //   "name": "Bill Date",
        //   "placeholder": "Select Bill Date",
        //   "iNote": ""
        // }],
        // Approved: [{
        //   "name": "Approved Status",
        //   "placeholder": "Select Approved Status",
        //   "iNote": ""
        // }],
        Expenses_5_Description: [{
          "name": "Expenses_5_Description",
          "placeholder": "Enter Expenses_5_Description",
          "iNote": ""
        }],
        Expenses_4_Description: [{
          "name": "Expenses_4_Description",
          "placeholder": "Enter Expenses_4_Description",
          "iNote": ""
        }],
        Expenses_3_Description: [{
          "name": "Expenses_3_Description",
          "placeholder": "Enter Expenses_3_Description",
          "iNote": ""
        }],
        Expenses_2_Description: [{
          "name": "Expenses_2_Description",
          "placeholder": "Enter Expenses_2_Description",
          "iNote": ""
        }],
        Expenses_1_Description: [{
          "name": "Expenses_1_Description",
          "placeholder": "Enter Expenses_1_Description",
          "iNote": ""
        }],
        Expenses_5_Amount: [{
          "name": "Expenses_5_Amount",
          "placeholder": "Enter Expenses_5_Amount",
          "iNote": ""
        }],
        Expenses_4_Amount: [{
          "name": "Expenses_4_Amount",
          "placeholder": "Enter Expenses_4_Amount",
          "iNote": ""
        }],
        Expenses_3_Amount: [{
          "name": "Expenses_3_Amount",
          "placeholder": "Enter Expenses_3_Amount",
          "iNote": ""
        }],
        Expenses_2_Amount: [{
          "name": "Expenses_2_Amount",
          "placeholder": "Enter Expenses_2_Amount",
          "iNote": ""
        }],
        Expenses_1_Amount: [{
          "name": "Expenses_1_Amount",
          "placeholder": "Enter Expenses_1_Amount",
          "iNote": ""
        }],
        PaperBillAmount: [{
          "name": "Paper Bill Amount",
          "placeholder": "Paper Bill Amount",
          "iNote": ""
        }],
        PerPaperRate: [{
          "name": "Per Paper Rate",
          "placeholder": "Per Paper Rate",
          "iNote": ""
        }],
        AnswersheetCount: [{
          "name": "Answersheet Count",
          "placeholder": "Answersheet Count",
          "iNote": ""
        }],
        TotalBillAmount: [{
          "name": "Total Bill Amount",
          "placeholder": "Total Bill Amount",
          "iNote": ""
        }],
        Issuedby: [{
          "name": "Issued by",
          "placeholder": "Enter Issued by ",
          "iNote": ""
        }],
        //AnswersheetCount: [{
        //    "name": "Answer sheet Count",
        //    "placeholder": "Enter Answer sheet Count",
        //    "iNote": ""
        //}],

        BundleType: [{
          "name": "Bundle Type",
          "placeholder": "Select Bundle Type",
          "iNote": ""
        }],
        PostStudentMarkView: [{
          "name": "Student Marks View",
          "placeholder": "Enter Student Marks View",
          "iNote": ""
        }],
        OpenMarksEntry: [{
          "name": "Open Cont Eval Marks Entry",
          "placeholder": "Enter Open Cont Eval Marks Entry",
          "iNote": ""
        }],
        TheoryDuration: [{
          "name": "Theory Exam Duration",
          "placeholder": "Select Theory Duration",
          "iNote": ""
        }],
        PracticalDuration: [{
          "name": "Practical Exam  Duration",
          "placeholder": "Select Practical Duration",
          "iNote": ""
        }],
        // IsPractical: [{
        //   "name": "IsPractical",
        //   "placeholder": "Select IsPractical",
        //   "iNote": ""
        // }],
        OtherUniversityFlag: [{
          "name": "OtherUniversity Flag",
          "placeholder": "Select OtherUniversity Flag",
          "iNote": ""
        }],
        IsPaperApproved: [{
          "name": "Is Paper Approved?",
          "placeholder": "Select Is Paper Approved?",
          "iNote": ""
        }],
        IsExternalLoginCreated: [{
          "name": "Is External LoginCreated",
          "placeholder": "Is External Login Created",
          "iNote": ""
        }],
        IsDocSentOnMail: [{
          "name": "Is Doc. Sent On Mail",
          "placeholder": "Is Doc Sent On Mail",
          "iNote": ""
        }],
        ScholarshipName: [{
          "name": "Scholarship Name",
          "placeholder": "Enter Scholarship Name",
          "iNote": ""
        }],
        ScholarshipCode: [{
          "name": "Scholarship Code",
          "placeholder": "Enter Scholarship Code",
          "iNote": ""
        }],
        ScholarshipType: [{
          "name": "Scholarship Type",
          "placeholder": "Select Scholarship Type ",
          "iNote": ""
        }],

        AddScholarshipCriteria: [{
          "name": "Add Scholarship Criteria",
          "placeholder": "Add Scholarship Criteria",
          "iNote": ""
        }],

        GetFeeStructure: [{
          "name": "Get Fee Structure",
          "placeholder": "Get Fee Structure",
          "iNote": ""
        }],

        TotalAcademicFee: [{
          "name": "Total Academic Fees",
          "placeholder": "Enter Total Academic Fees",
          "iNote": ""
        }],
        ExamFees: [{
          "name": "Exam Fees",
          "placeholder": "Enter Exam Fees",
          "iNote": ""
        }],
        PercentageOrRange: [{
          "name": "Percentage/Range",
          "placeholder": "Percentage/Range",
          "iNote": ""
        }],
        Range: [{
          "name": "Range",
          "placeholder": "Enter Range",
          "iNote": ""
        }],
        ScholarshipPercentage: [{
          "name": "Scholarship %",
          "placeholder": "Enter Scholarship %",
          "iNote": ""
        }],
        RangeOfPercentageFrom: [{
          "name": "Range Of % From",
          "placeholder": "Enter Range Of % From",
          "iNote": ""
        }],
        RangeOfPercentageTo: [{
          "name": "Range Of % To",
          "placeholder": "Enter Range Of % To",
          "iNote": ""
        }],
        ScholarshipFee: [{
          "name": "Scholarship Fee",
          "placeholder": "Enter Scholarship Fee",
          "iNote": ""
        }],
        StudentApplicableFee: [{
          "name": "Student Applicable Fee",
          "placeholder": "Enter Student Applicable Fee",
          "iNote": ""
        }],
        ExamFeesExcluding: [{
          "name": "Fee (Excluding Exam Fee)",
          "placeholder": "Enter Fee (Excluding Exam Fee)",
          "iNote": ""
        }],


        GetScholarshipCriteria: [{
          "name": "Get Scholarship Criteria",
          "placeholder": "Get Scholarship Criteria",
          "iNote": ""
        }],
        SemFlag: [{
          "name": "Sem Flag",
          "placeholder": "Enter Sem Flag",
          "iNote": ""
        }],
        AbsoluteGradeMaxMarks: [{
          "name": " Absolute Grade Max Marks",
          "placeholder": "Enter Grade Max Marks",
          "iNote": ""
        }],
        AbsoluteGradeMinMarks: [{
          "name": "Absolute Grade Min Marks",
          "placeholder": "Enter Grade Min Marks",
          "iNote": ""
        }],

        ReasonOfRefund: [{
          "name": "Reason Of Refund",
          "placeholder": "Enter Reason Of Refund",
          "iNote": ""
        }],


        BankAccountNo: [{
          "name": "Bank Account No.",
          "placeholder": "Enter Bank Account No.",
          "iNote": ""
        }],

        Narration: [{
          "name": "Narration",
          "placeholder": "Enter Narration",
          "iNote": ""
        }],


        DDChequeNo: [{
          "name": "DD/Cheque No.",
          "placeholder": "Enter DD Cheque No.",
          "iNote": ""
        }],


        DDChequeDate: [{
          "name": "DD/Cheque Date",
          "placeholder": "Enter DD/Cheque Date",
          "iNote": ""
        }],

        RealisationDate: [{
          "name": "Realisation Date",
          "placeholder": "Enter Realisation Date",
          "iNote": ""
        }],
        PRNNOwise: [{
          "name": "PRNNO wise",
          "placeholder": "PRNNO wise",
          "iNote": ""
        }],


        CurrentProgram: [{
          "name": "Current Program ",
          "placeholder": "Enter Current Program",
          "iNote": ""
        }],
        NewProgram: [{
          "name": "New Program ",
          "placeholder": "Enter New Program",
          "iNote": ""
        }],
        CurrentProgramPart: [{
          "name": "Current Sem /Part ",
          "placeholder": "Enter Current Sem /Part",
          "iNote": ""
        }],
        NewProgramPart: [{
          "name": "New Sem /Part ",
          "placeholder": "Enter New Sem /Part",
          "iNote": ""
        }],
        CurrentBranch: [{
          "name": "Current Branch ",
          "placeholder": "Enter Current Branch",
          "iNote": ""
        }],
        NewBranch: [{
          "name": "New Branch ",
          "placeholder": "Enter New Branch",
          "iNote": ""
        }],
        StudentSchoolName: [{
          "name": "Current School ",
          "placeholder": "Enter School Name",
          "iNote": ""
        }],
        SchoolList: [{
          "name": "New School ",
          "placeholder": "Select School",
          "iNote": ""
        }],


        MTech: [{
          "name": "M.Tech Sponsor",
          "placeholder": "Select M.Tech Sponsor",
          "iNote": ""
        }],
        GATEQualified: [{
          "name": "GATE Appeared",
          "placeholder": "Select GATE Appeared",
          "iNote": ""
        }],
        StudentNameAsSSC: [{
          "name": "Student Name (As per SSC Certificate)",
          "placeholder": "Enter Student Name (As per SSC Certificate) ",
          "iNote": ""
        }],
        MotherNameAsSSC: [{
          "name": "Mother Name (As per SSC Certificate)",
          "placeholder": "Enter Mother Name (As per SSC Certificate) ",
          "iNote": ""
        }],
        AllotmentAppplicationNo: [{
          "name": "Allotment Appplication No",
          "placeholder": "Allotment Appplication No",
          "iNote": ""

        }],
        AcademicCalnderDescription: [{
          "name": "Calender Description",
          "placeholder": "Enter Calender Description",
          "iNote": ""
        }],
        AcademicCalnderRemark: [{
          "name": "Calender Remark",
          "placeholder": "Enter Calender Remark",
          "iNote": ""
        }],
        CircularsSubject: [{
          "name": "Circular Subject",
          "placeholder": "Enter Circular Subject",
          "iNote": ""
        }],
        CircularsDescription: [{
          "name": "Circular Description",
          "placeholder": "Enter Circular Description",
          "iNote": ""
        }],
        QuestionSetApproval: [{
          "name": "Set Approval Status",
          "placeholder": "QuestionSetApproval",
          "iNote": ""
        }],

        AllQuestionPaperStructure: [{
          "name": "All Question Paper Structure ",
          "placeholder": "",
          "iNote": ""
        }],

      }
    ];

    return data[0];
  };

}
