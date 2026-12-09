import { v4 as uuidv4 } from "uuid";
import model from "./model";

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
    function enrollUserInCourse(userId, courseId) {
    return model.create({
        user: userId,
        course: courseId,
        _id: `${userId}-${courseId}`,
    });
    }
    function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
    }
    function unenrollAllUsersFromCourse(courseId) {
        return model.deleteMany({ course: courseId });
    }
    async function findCoursesForUser(userId) {
        const enrollments = await model.find({ user: userId }).populate("course");
        return enrollments.map((enrollment) => enrollment.course);
    }
    return {
        findAllEnrollments,
        findEnrollmentsForUser,
        enrollUserInCourse,
        unenrollUserFromCourse,
        unenrollAllUsersFromCourse,
        findCoursesForUser,
    };
}
