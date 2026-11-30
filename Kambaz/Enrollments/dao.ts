import { v4 as uuidv4 } from "uuid";

export default function EnrollmentsDao(db) {
    function findAllEnrollments() {
        return db.enrollments;
    }
    function findEnrollmentsForUser(userId) {
        return db.enrollments.filter((enrollment) => enrollment.user === userId);
    }
    function findEnrollment(userId, courseId) {
        return db.enrollments.find(
            (enrollment) => enrollment.user === userId && enrollment.course === courseId,
        );
    }
    // Enrolling twice returns the existing enrollment instead of a duplicate.
    function enrollUserInCourse(userId, courseId) {
        const existing = findEnrollment(userId, courseId);
        if (existing) return existing;
        const enrollment = { _id: uuidv4(), user: userId, course: courseId };
        db.enrollments = [...db.enrollments, enrollment];
        return enrollment;
    }
    function unenrollUserFromCourse(userId, courseId) {
        db.enrollments = db.enrollments.filter(
            (enrollment) => !(enrollment.user === userId && enrollment.course === courseId),
        );
    }
    return {
        findAllEnrollments,
        findEnrollmentsForUser,
        enrollUserInCourse,
        unenrollUserFromCourse,
    };
}
