package com.wipro.capstone.course;

import com.wipro.capstone.course.dto.CourseRequest;
import com.wipro.capstone.course.dto.CourseResponse;
import com.wipro.capstone.course.entity.Course;
import com.wipro.capstone.course.exception.CourseNotFoundException;
import com.wipro.capstone.course.exception.DuplicateCourseException;
import com.wipro.capstone.course.repository.CourseRepository;
import com.wipro.capstone.course.service.CourseService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    private Course sampleCourse;

    @BeforeEach
    void setUp() {
        sampleCourse = new Course();
        sampleCourse.setCourseId(1L);
        sampleCourse.setCourseCode("CS301");
        sampleCourse.setCourseName("Microservices Architecture");
        sampleCourse.setDepartment("CSE");
        sampleCourse.setCredits(4);
        sampleCourse.setInstructorName("Dr. Ananya Sharma");
        sampleCourse.setMaxCapacity(60);
        sampleCourse.setDescription("Spring Cloud & Kafka");
    }

    @Test
    void createCourse_success() {
        CourseRequest request = new CourseRequest(
                "cs301", "Microservices Architecture", "cse", 4, "Dr. Ananya Sharma", 60, "Spring Cloud");
        when(courseRepository.existsByCourseCodeIgnoreCase("CS301")).thenReturn(false);
        when(courseRepository.save(any(Course.class))).thenReturn(sampleCourse);

        CourseResponse response = courseService.createCourse(request);

        assertThat(response.courseCode()).isEqualTo("CS301");
        assertThat(response.credits()).isEqualTo(4);
        verify(courseRepository).save(any(Course.class));
    }

    @Test
    void createCourse_duplicateCodeThrowsConflict() {
        CourseRequest request = new CourseRequest(
                "CS301", "Microservices Architecture", "CSE", 4, "Dr. Ananya Sharma", 60, null);
        when(courseRepository.existsByCourseCodeIgnoreCase("CS301")).thenReturn(true);

        assertThatThrownBy(() -> courseService.createCourse(request))
                .isInstanceOf(DuplicateCourseException.class)
                .hasMessageContaining("CS301");
        verify(courseRepository, never()).save(any());
    }

    @Test
    void getCourseById_notFoundThrows() {
        when(courseRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> courseService.getCourseById(99L))
                .isInstanceOf(CourseNotFoundException.class);
    }

    @Test
    void getAllCourses_filtersByDepartment() {
        when(courseRepository.findByDepartmentIgnoreCase("CSE")).thenReturn(List.of(sampleCourse));

        List<CourseResponse> result = courseService.getAllCourses("CSE", null);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).department()).isEqualTo("CSE");
    }
}
